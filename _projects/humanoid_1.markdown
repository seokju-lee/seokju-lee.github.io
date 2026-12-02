---
layout: page
title: Learning Blind Humanoid Locomotion
description: Proprioceptive humanoid locomotion with persistent terrain belief, validated on real-world stairs and slopes.
date: 2026-12-02
img: /assets/img/projects/humanoid/pbf_stair_ascent.jpg
duration: "2025.06 - 2026.12"
featured: true
tags: [Isaac Gym, Humanoid, Reinforcement Learning, Sim-to-Real]
category: Legged robotics
summary: "From disentangled world model learning to Persistent Belief Filtering for blind humanoid locomotion."
---


***

### Project Overview

This project studies humanoid locomotion over complex terrain using proprioceptive observations, without relying on cameras or LiDAR for locomotion control. Building on disentangled world model learning, the project now introduces **Persistent Belief Filtering (PBF)**: a method that accumulates terrain information over time and uses the resulting belief and confidence to guide locomotion.

<div class="project-figure" style="max-width: 80%;">
    <img src="/assets/img/projects/humanoid/pbf_stair_ascent.jpg" alt="Unitree G1 climbing real-world stairs using Persistent Belief Filtering">
    <span class="caption">Unitree G1 climbing stairs with PBF using proprioception alone.</span>
</div>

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

### Earlier Work: Disentangled World Model Learning

The earlier phase of this project learns a **disentangled latent representation** that separates intrinsic states related to robot dynamics from extrinsic states describing terrain and contact conditions, using sensor observation histories.

By disentangling these states, the robot can effectively distinguish between its own body dynamics and external environmental factors, leading to more robust locomotion.

#### Model Architecture

The proposed architecture utilizes a single encoder that maps observation histories to latent variables. These variables are processed as follows:

<div class="project-figure" style="max-width: 80%;">
    <img src="/assets/img/projects/humanoid/humanoid_architecture.png" alt="Model Architecture">
    <span class="caption">Disentangled world model architecture from the earlier phase of the project.</span>
</div>

* **Latent Splitting:** The latent variables are split into intrinsic and extrinsic components.
* **Policy Learning:** These components are fed into an actor-critic walking policy trained with PPO (Proximal Policy Optimization) and auxiliary reconstruction losses.
* **Regularization:** The methodology designs regularization terms to enforce separation between intrinsic and extrinsic latents.
* **Time-Biased Queries:** The model leverages time-biased queries to emphasize important moments in the history.

### Acknowledgement

This research was supported by the Korea Institute of Machinery and Materials (KIMM).
