---
layout: page
title: Learning Blind Humanoid Locomotion
description: Proprioceptive humanoid locomotion with persistent terrain belief, validated on real-world stairs and slopes.
date: 2026-12-02
img: /assets/img/projects/humanoid/pbf_real_stairs_card.jpg
duration: "2025.06 - 2026.12"
featured: true
tags: [Isaac Gym, Isaac Lab, Humanoid, Reinforcement Learning, Sim-to-Real]
category: Legged robotics
summary: "From Disentangled State Reconstruction to Persistent Belief Filtering for blind humanoid locomotion."
---


***

### Project Overview

This project studies humanoid locomotion over complex terrain using proprioceptive observations, without relying on cameras or LiDAR for locomotion control. Building on **Disentangled State Reconstruction (DSR)**, the project now introduces **Persistent Belief Filtering (PBF)**: a method that accumulates terrain information over time and uses the resulting belief and confidence to guide locomotion.

### Summary Video

<div class="project-figure">
    <video id="pbf-summary-video" controls playsinline preload="none" width="1920" height="1080" poster="https://seokju-lee.github.io/pbf/assets/videos/featured/summary.jpg" aria-label="PBF summary video">
        <source src="https://seokju-lee.github.io/pbf/assets/videos/featured/summary.mp4" type="video/mp4">
        Your browser does not support embedded video. <a href="https://seokju-lee.github.io/pbf/assets/videos/featured/summary.mp4">Watch the PBF summary video</a>.
    </video>
    <span class="caption">An overview of PBF, simulation results, and real-world humanoid locomotion.</span>
</div>

### Persistent Belief Filtering

A short observation history can infer local terrain, but individual estimates can vary as the robot moves. PBF maintains a spatially aligned terrain belief across successive steps so that the policy can use accumulated information about stairs and slopes.

* **Estimate:** Infer an instantaneous 11 × 17 terrain height map and body velocity from a short proprioceptive history.
* **Align and update:** Transport the previous belief into the current robot frame using estimated motion, then combine it with the current estimate through recursive filtering and recurrent refinement.
* **Assess confidence:** Update confidence from the temporal shape consistency of the terrain belief.
* **Adapt locomotion:** Provide the persistent belief and confidence, together with proprioception, to the locomotion policy.

<div class="project-figure">
    <img src="/assets/img/projects/humanoid/pbf_framework.jpg" alt="PBF architecture showing proprioceptive history, motion alignment, recursive terrain belief, confidence, and locomotion policy" loading="lazy">
    <span class="caption">PBF maintains a persistent terrain representation and supplies its confidence to the locomotion policy.</span>
</div>

### Simulation and Real-World Validation

Simulation experiments evaluate terrain reconstruction, stair traversal, and foot trajectories across stair heights and commands. Real-world experiments deploy PBF onboard a **Unitree G1** for stair ascent, stair descent, and continuous slope traversal.

* **Stair traversal:** The December 2026 experiments recorded successful ascent in 7/7 trials and descent in 7/7 trials on a 28-step staircase. These are the observed outcomes of the reported trials.
* **Persistent terrain memory:** Onboard logs confirm that the terrain belief is passed between control steps and updated throughout traversal.
* **Onboard inference:** Median policy inference time was 5.59 ms, with a nominal control rate of 50 Hz.

The project website includes simulation comparisons, real-world recordings, terrain belief and confidence visualizations, and an interactive browser policy demo.

[PBF Project Website](https://seokju-lee.github.io/pbf/) · [PBF Paper on arXiv](https://arxiv.org/abs/2612.02168)

### Earlier Work: Disentangled State Reconstruction

**Disentangled State Reconstruction (DSR)** learns separate representations of robot dynamics and terrain context from proprioceptive observation histories. Intrinsic robot states and terrain-related states have different temporal dependencies: recent observations provide motion cues, while a longer history provides accumulated contact information about the terrain.

The ICCAS 2026 paper, *Learning Humanoid Locomotion via Disentangled State Reconstruction*, investigates this idea using separate intrinsic and extrinsic reconstruction pathways with different observation horizons.

#### Model Architecture

<div class="project-figure">
    <a href="/assets/img/projects/humanoid/dsr_framework.jpg">
        <img src="/assets/img/projects/humanoid/dsr_framework.jpg" alt="DSR architecture with separate short-history intrinsic and long-history extrinsic encoders, normalized latent inputs to the actor, and training-only reconstruction decoders and privileged critic" width="4770" height="2679" loading="lazy">
    </a>
    <span class="caption">DSR encodes short- and long-term observation histories separately. Solid paths are used during training and deployment; dashed paths are used only during training.</span>
</div>

* **Intrinsic reconstruction:** A short history of 3 observations produces a 32-dimensional latent representation, supervised by reconstructing noise-free proprioceptive channels and base linear velocity.
* **Extrinsic reconstruction:** A longer history of 12 observations produces a 48-dimensional latent representation, supervised by reconstructing a local 17 × 11 terrain height scan.
* **Locomotion policy:** The two latent vectors are independently normalized with LayerNorm and concatenated as the actor's input. At deployment, the actor uses these representations derived solely from proprioceptive history.
* **Joint training:** PPO, separate reconstruction losses, and latent-magnitude regularization jointly train the encoders and policy. The reconstruction decoders and the critic's privileged state input are used only during training.

#### Simulation Results

DSR is trained in Isaac Gym with 4,096 parallel environments and evaluated against Vanilla RL, DreamWaQ, and Denoising World Model Learning (DWL) on stairs, slopes, discrete obstacles, and uneven terrain. Velocity tracking is evaluated on a shared, fixed distribution of terrain difficulties with the curriculum disabled.

* **Intrinsic reconstruction:** Aggregate reconstruction MSE decreases from 0.0492 with DWL to 0.0170 with DSR, a 65.4% reduction.
* **Terrain reconstruction:** Mean height-scan nMAE across the four terrain types decreases modestly from 0.0507 to 0.0484 compared with DWL.
* **Velocity tracking:** DSR achieves the lowest linear and angular tracking MSE among the compared methods on stairs, discrete obstacles, and uneven terrain, with reductions of up to 34.5% and 51.3%, respectively, relative to the best baselines.

The gains are terrain-dependent: slope tracking and base-velocity estimation do not improve over the best baselines. Since both the architecture and observation horizons change, these results evaluate the overall DSR configuration without isolating the contribution of temporal separation alone.

[Related publication: Learning Humanoid Locomotion via Disentangled State Reconstruction](/#lee2026dsr)

### Acknowledgement

This research was supported by the Korea Institute of Machinery and Materials (KIMM).
