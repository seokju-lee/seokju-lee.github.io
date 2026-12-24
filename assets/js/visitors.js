// Interactive dotted globe for the visitor section (_includes/visitors.html).
(function () {
  'use strict';
  var box = document.getElementById('visitors-globe');
  var dataTag = document.getElementById('visitors-data');
  if (!box || !dataTag) return;

  var canvas = box.querySelector('canvas');
  var tip = box.querySelector('.visitors-tip');
  var ctx = canvas.getContext('2d');
  var countries = JSON.parse(dataTag.textContent) || [];
  var RAD = Math.PI / 180;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var max = countries.reduce(function (m, c) { return Math.max(m, c.visitors); }, 1);

  var land = [];     // dots of countries without visitors
  var visited = [];  // { alpha, dots } per visited country
  var placed = [];   // markers on the visible side, for hit testing
  var size = 0, R = 0, mid = 0;
  var lon = (countries.length ? countries[0].lon : 127) * RAD;
  var lat = 18 * RAD;
  var target = null, drag = null, visible = true, hovering = false, highlighted = null, last = 0;

  function weight(c) { return Math.log(c.visitors + 1) / Math.log(max + 1); }

  function toVectors(flat) {
    var out = [];
    for (var i = 0; i < flat.length; i += 2) {
      var l = flat[i] * RAD, p = flat[i + 1] * RAD;
      out.push([Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)]);
    }
    return out;
  }

  // Rotate a unit vector so that (lon, lat) faces the viewer.
  function project(v) {
    var x = v[0] * Math.cos(lon) - v[2] * Math.sin(lon);
    var z = v[0] * Math.sin(lon) + v[2] * Math.cos(lon);
    return {
      x: mid + R * x,
      y: mid - R * (v[1] * Math.cos(lat) - z * Math.sin(lat)),
      z: v[1] * Math.sin(lat) + z * Math.cos(lat)
    };
  }

  function drawDots(dots, color, alpha) {
    ctx.fillStyle = color;
    var r = size / 330;
    // Two passes, so that dots near the edge fade out.
    [[0.02, 0.35, 0.45], [0.35, 2, 1]].forEach(function (band) {
      ctx.globalAlpha = alpha * band[2];
      ctx.beginPath();
      dots.forEach(function (v) {
        var p = project(v);
        if (p.z <= band[0] || p.z > band[1]) return;
        ctx.moveTo(p.x + r, p.y);
        ctx.arc(p.x, p.y, r, 0, 6.2832);
      });
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function draw(now) {
    ctx.clearRect(0, 0, size, size);
    var glow = ctx.createRadialGradient(mid, mid, R * 0.95, mid, mid, R * 1.12);
    glow.addColorStop(0, 'rgba(0,54,159,0.16)');
    glow.addColorStop(1, 'rgba(0,54,159,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);

    var sea = ctx.createRadialGradient(mid - R * 0.35, mid - R * 0.4, R * 0.1, mid, mid, R);
    sea.addColorStop(0, '#ffffff');
    sea.addColorStop(1, '#e3ebf9');
    ctx.fillStyle = sea;
    ctx.beginPath();
    ctx.arc(mid, mid, R, 0, 6.2832);
    ctx.fill();

    drawDots(land, '#a9b6cc', 1);
    visited.forEach(function (g) { drawDots(g.dots, '#00369f', g.alpha); });

    placed = [];
    countries.forEach(function (c, i) {
      var p = project(c.vector);
      if (p.z < 0.08) return;
      var r = 3 + 4 * weight(c);
      var on = highlighted === c.code;
      var pulse = still ? 0.5 : (now / 2200 + i * 0.37) % 1;
      ctx.fillStyle = '#00369f';
      ctx.globalAlpha = (1 - pulse) * 0.3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + pulse * (on ? 18 : 10), 0, 6.2832);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, on ? r + 2 : r, 0, 6.2832);
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fff';
      ctx.stroke();
      placed.push({ c: c, x: p.x, y: p.y, r: Math.max(r + 5, 12) });
    });
  }

  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(50, now - last);
    last = now;
    if (!visible) return;
    if (target) {
      var d = Math.atan2(Math.sin(target.lon - lon), Math.cos(target.lon - lon));
      var k = still ? 1 : 1 - Math.exp(-dt / 180);
      lon += d * k;
      lat += (target.lat - lat) * k;
    } else if (!drag && !hovering && !still) {
      lon += dt * 0.00006;
    }
    draw(now);
  }

  function resize() {
    size = box.clientWidth;
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.round(size * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    mid = size / 2;
    R = size * 0.43;
    draw(last);
  }

  function showTip(e) {
    var b = canvas.getBoundingClientRect();
    var x = e.clientX - b.left, y = e.clientY - b.top, best = null, bestD = Infinity;
    placed.forEach(function (m) {
      var d = Math.hypot(m.x - x, m.y - y);
      if (d < m.r && d < bestD) { best = m; bestD = d; }
    });
    hovering = !!best;
    tip.hidden = !best;
    if (!best) return;
    tip.textContent = best.c.name + ': ' + best.c.visitors.toLocaleString() +
      (best.c.visitors === 1 ? ' visitor' : ' visitors') + ' (' + best.c.share + '%)';
    tip.style.left = Math.max(0, Math.min(size - tip.offsetWidth, best.x - tip.offsetWidth / 2)) + 'px';
    tip.style.top = Math.max(0, best.y - best.r - tip.offsetHeight - 4) + 'px';
  }

  function clampLat(v) { return Math.max(-1.2, Math.min(1.2, v)); }

  canvas.addEventListener('pointerdown', function (e) {
    drag = { x: e.clientX, y: e.clientY };
    target = null;
    canvas.setPointerCapture(e.pointerId);
    showTip(e);
  });
  canvas.addEventListener('pointermove', function (e) {
    if (!drag) { showTip(e); return; }
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 1) return;
    tip.hidden = true;
    lon -= (e.clientX - drag.x) / R;
    lat = clampLat(lat + (e.clientY - drag.y) / R);
    drag = { x: e.clientX, y: e.clientY };
  });
  ['pointerup', 'pointercancel'].forEach(function (type) {
    canvas.addEventListener(type, function () { drag = null; });
  });
  canvas.addEventListener('pointerleave', function () { tip.hidden = true; hovering = false; });
  canvas.addEventListener('keydown', function (e) {
    var step = 12 * RAD;
    if (e.key === 'ArrowLeft') lon -= step;
    else if (e.key === 'ArrowRight') lon += step;
    else if (e.key === 'ArrowUp') lat = clampLat(lat + step);
    else if (e.key === 'ArrowDown') lat = clampLat(lat - step);
    else return;
    target = null;
    e.preventDefault();
  });

  // Pointing at a country in the list turns the globe to it.
  document.querySelectorAll('.visitors-list li').forEach(function (row) {
    var c = countries.filter(function (x) { return x.code === row.dataset.code; })[0];
    if (!c) return;
    row.addEventListener('pointerenter', function () {
      highlighted = c.code;
      target = { lon: c.lon * RAD, lat: clampLat(c.lat * RAD * 0.8) };
    });
    row.addEventListener('pointerleave', function () { highlighted = null; target = null; });
  });

  countries.forEach(function (c) { c.vector = toVectors([c.lon, c.lat])[0]; });
  new ResizeObserver(resize).observe(box);
  new IntersectionObserver(function (entries) {
    visible = entries[entries.length - 1].isIntersecting;
  }, { rootMargin: '100px' }).observe(box);

  fetch(box.dataset.dots).then(function (r) { return r.json(); }).then(function (all) {
    var byCode = {};
    countries.forEach(function (c) { byCode[c.code] = c; });
    Object.keys(all).forEach(function (code) {
      var dots = toVectors(all[code]);
      if (byCode[code]) visited.push({ alpha: 0.4 + 0.5 * weight(byCode[code]), dots: dots });
      else land = land.concat(dots);
    });
  }).catch(function () { /* the markers still work without the map */ });

  requestAnimationFrame(frame);
}());
