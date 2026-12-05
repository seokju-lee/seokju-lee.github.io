---
layout: page
title: Learning Fast Path Tracking for Wheeled-Legged Robots
description: Fast path tracking in collaboration with ETH Zurich RSL, using a MoE controller evaluated in Isaac Lab and Gazebo.
date: 2025-10-24
img: /assets/img/projects/wlr/wlr_moe_card_20261206.jpg
duration: "2025.10 - present"
tags: [Isaac Lab, Gazebo, ROS 2, Wheeled-Legged Robot, Fast Path Tracking, Reinforcement Learning]
category: Legged robotics
summary: "Fast wheeled-legged path tracking with ETH Zurich RSL: a mixture-of-experts controller for sharp turns and learned finish-line braking."
---

### Project Overview

In collaboration with the **Robotic Systems Lab (RSL) at ETH Zurich**, this project develops **fast path tracking** for an ANYmal-D robot equipped with wheels. A **mixture-of-experts (MoE) policy** coordinates leg posture and wheel motion to accelerate along straights, negotiate tight corners, and brake near the finish line.

[RSL GitHub · Gazebo / ROS 2](https://github.com/leggedrobotics/wlr-competition-2025) · [RSL GitHub · Isaac Lab](https://github.com/leggedrobotics/wlr-competition-2025-IsaacLab) · [Wheeled-Legged Robotics Workshop](https://www.wheeledleggedrobotics.com/)

The policy runs at **50 Hz**, using proprioceptive feedback and a **14-point preview of the reference path**. It outputs 12 leg-joint position targets and four wheel-speed targets. Training takes place in Isaac Lab, followed by deployment of the exported policy through a ROS 2 C++ controller in Gazebo.

### Simulation Videos

The following recordings show the same exported policy following the **RSL, MSC, IROS, and WLR tracks** in two simulators. All videos run at normal simulation speed and include the finish-line braking phase. The overlays show recorded speed, track progress, and the reference path. Each simulator's RSL demonstration is followed by a row of three additional tracks.

#### Isaac Lab

<div class="project-figure">
    <video id="wlr-isaaclab-video" controls playsinline preload="none" width="1280" height="720" poster="/assets/img/projects/wlr/isaaclab_path_tracking_20261206.jpg" aria-label="Wheeled-legged MoE path tracking in Isaac Lab">
        <source src="/assets/videos/projects/wlr/isaaclab_path_tracking_20261206.mp4" type="video/mp4">
        <a href="/assets/videos/projects/wlr/isaaclab_path_tracking_20261206.mp4">Watch the Isaac Lab demonstration</a>.
    </video>
    <span class="caption">Native Isaac Lab simulation: acceleration, cornering, and learned braking along the RSL reference path.</span>
</div>

<div class="wlr-track-grid" role="group" aria-label="Isaac Lab: MSC, IROS, and WLR tracks">
    <figure>
        <video id="wlr-isaaclab-msc-video" controls playsinline preload="metadata" width="1280" height="720" poster="/assets/img/projects/wlr/isaaclab_msc_path_tracking_20261206.jpg" aria-label="MSC fast path tracking in Isaac Lab">
            <source src="/assets/videos/projects/wlr/isaaclab_msc_path_tracking_20261206.mp4" type="video/mp4">
            <a href="/assets/videos/projects/wlr/isaaclab_msc_path_tracking_20261206.mp4">Watch the MSC demonstration in Isaac Lab</a>.
        </video>
        <figcaption><strong>MSC</strong><a href="/assets/videos/projects/wlr/isaaclab_msc_path_tracking_20261206.mp4" aria-label="Open the MSC video in Isaac Lab">Open video</a></figcaption>
    </figure>
    <figure>
        <video id="wlr-isaaclab-iros-video" controls playsinline preload="metadata" width="1280" height="720" poster="/assets/img/projects/wlr/isaaclab_iros_path_tracking_20261206.jpg" aria-label="IROS fast path tracking in Isaac Lab">
            <source src="/assets/videos/projects/wlr/isaaclab_iros_path_tracking_20261206.mp4" type="video/mp4">
            <a href="/assets/videos/projects/wlr/isaaclab_iros_path_tracking_20261206.mp4">Watch the IROS demonstration in Isaac Lab</a>.
        </video>
        <figcaption><strong>IROS</strong><a href="/assets/videos/projects/wlr/isaaclab_iros_path_tracking_20261206.mp4" aria-label="Open the IROS video in Isaac Lab">Open video</a></figcaption>
    </figure>
    <figure>
        <video id="wlr-isaaclab-wlr-video" controls playsinline preload="metadata" width="1280" height="720" poster="/assets/img/projects/wlr/isaaclab_wlr_path_tracking_20261206.jpg" aria-label="WLR fast path tracking in Isaac Lab">
            <source src="/assets/videos/projects/wlr/isaaclab_wlr_path_tracking_20261206.mp4" type="video/mp4">
            <a href="/assets/videos/projects/wlr/isaaclab_wlr_path_tracking_20261206.mp4">Watch the WLR demonstration in Isaac Lab</a>.
        </video>
        <figcaption><strong>WLR</strong><a href="/assets/videos/projects/wlr/isaaclab_wlr_path_tracking_20261206.mp4" aria-label="Open the WLR video in Isaac Lab">Open video</a></figcaption>
    </figure>
</div>

#### Gazebo / ROS 2

<div class="project-figure">
    <video id="wlr-gazebo-video" controls playsinline preload="none" width="1280" height="720" poster="/assets/img/projects/wlr/gazebo_path_tracking_20261206.jpg" aria-label="Wheeled-legged MoE policy deployed through ROS 2 in Gazebo">
        <source src="/assets/videos/projects/wlr/gazebo_path_tracking_20261206.mp4" type="video/mp4">
        <a href="/assets/videos/projects/wlr/gazebo_path_tracking_20261206.mp4">Watch the Gazebo demonstration</a>.
    </video>
    <span class="caption">Native Gazebo simulation: the same TorchScript policy executes through the ROS 2 controller, including a controlled stop after the finish.</span>
</div>

<div class="wlr-track-grid" role="group" aria-label="Gazebo / ROS 2: MSC, IROS, and WLR tracks">
    <figure>
        <video id="wlr-gazebo-msc-video" controls playsinline preload="metadata" width="1280" height="720" poster="/assets/img/projects/wlr/gazebo_msc_path_tracking_20261206.jpg" aria-label="MSC fast path tracking in Gazebo / ROS 2">
            <source src="/assets/videos/projects/wlr/gazebo_msc_path_tracking_20261206.mp4" type="video/mp4">
            <a href="/assets/videos/projects/wlr/gazebo_msc_path_tracking_20261206.mp4">Watch the MSC demonstration in Gazebo / ROS 2</a>.
        </video>
        <figcaption><strong>MSC</strong><a href="/assets/videos/projects/wlr/gazebo_msc_path_tracking_20261206.mp4" aria-label="Open the MSC video in Gazebo / ROS 2">Open video</a></figcaption>
    </figure>
    <figure>
        <video id="wlr-gazebo-iros-video" controls playsinline preload="metadata" width="1280" height="720" poster="/assets/img/projects/wlr/gazebo_iros_path_tracking_20261206.jpg" aria-label="IROS fast path tracking in Gazebo / ROS 2">
            <source src="/assets/videos/projects/wlr/gazebo_iros_path_tracking_20261206.mp4" type="video/mp4">
            <a href="/assets/videos/projects/wlr/gazebo_iros_path_tracking_20261206.mp4">Watch the IROS demonstration in Gazebo / ROS 2</a>.
        </video>
        <figcaption><strong>IROS</strong><a href="/assets/videos/projects/wlr/gazebo_iros_path_tracking_20261206.mp4" aria-label="Open the IROS video in Gazebo / ROS 2">Open video</a></figcaption>
    </figure>
    <figure>
        <video id="wlr-gazebo-wlr-video" controls playsinline preload="metadata" width="1280" height="720" poster="/assets/img/projects/wlr/gazebo_wlr_path_tracking_20261206.jpg" aria-label="WLR fast path tracking in Gazebo / ROS 2">
            <source src="/assets/videos/projects/wlr/gazebo_wlr_path_tracking_20261206.mp4" type="video/mp4">
            <a href="/assets/videos/projects/wlr/gazebo_wlr_path_tracking_20261206.mp4">Watch the WLR demonstration in Gazebo / ROS 2</a>.
        </video>
        <figcaption><strong>WLR</strong><a href="/assets/videos/projects/wlr/gazebo_wlr_path_tracking_20261206.mp4" aria-label="Open the WLR video in Gazebo / ROS 2">Open video</a></figcaption>
    </figure>
</div>

### Four Experts, One Controller

* **Straight:** Builds speed on straights and gentle curves.
* **Turn:** Handles curved paths and tighter steering maneuvers.
* **Drift:** Learns maneuvers for abrupt direction changes and hairpin-like corners.
* **Brake:** Decelerates and stabilizes the robot around the finish line.

A learned driving gate blends the straight, turn, and drift experts using the current observation, path preview, and a short motion history. A separate learned brake head controls the brake expert's contribution using robot motion and the remaining path distance. The final action is a weighted combination of the four experts.

### Training and Sim-to-Sim Transfer

Training uses **4,096 parallel Isaac Lab environments** with varied paths and randomized friction, actuator gains, and wheel damping. The experts are first trained independently. The driving gate is then trained with fixed experts before joint fine-tuning; finally, the brake head learns when to blend in the braking expert.

The exported TorchScript module includes the policy's observation normalization and history buffer. The ROS 2 controller reconstructs the same observations and applies the same action scaling in Gazebo. This setup evaluates transfer between different simulation engines while keeping the learned policy weights fixed.

Evaluation covers the RSL, MSC, WLR, and IROS reference tracks, focusing on path completion, deviation from the reference, cornering behavior, and stability after braking.
