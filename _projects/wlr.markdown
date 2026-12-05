---
layout: page
title: Learning Wheeled-Legged Robot Path Tracking
description: MoE-based path tracking with learned cornering and braking, evaluated in Isaac Lab and Gazebo.
date: 2026-12-06
img: /assets/img/projects/wlr/wlr_moe_card_20261206.jpg
duration: "2025.10 - present"
tags: [Isaac Lab, Gazebo, ROS 2, Wheeled-Legged Robot, Path Tracking, Reinforcement Learning]
category: Legged robotics
summary: "A mixture-of-experts controller for fast wheeled-legged path tracking, sharp turns, and learned finish-line braking."
---

### Project Overview

This project develops a **mixture-of-experts (MoE) policy** for fast path tracking with an ANYmal-D robot equipped with wheels. The controller coordinates leg posture and wheel motion to accelerate along straights, negotiate tight corners, and brake near the finish line.

The policy runs at **50 Hz**, using proprioceptive feedback and a **14-point preview of the reference path**. It outputs 12 leg-joint position targets and four wheel-speed targets. Training takes place in Isaac Lab, followed by deployment of the exported policy through a ROS 2 C++ controller in Gazebo.

### Simulation Videos

The following recordings show the same exported policy following the approximately **123 m RSL track** in two simulators. Both videos run at normal simulation speed and include the finish-line braking phase. The overlays show recorded speed and track progress.

#### Isaac Lab

<div class="project-figure">
    <video id="wlr-isaaclab-video" controls playsinline preload="none" width="1280" height="720" poster="/assets/img/projects/wlr/isaaclab_path_tracking_20261206.jpg" aria-label="Wheeled-legged MoE path tracking in Isaac Lab">
        <source src="/assets/videos/projects/wlr/isaaclab_path_tracking_20261206.mp4" type="video/mp4">
        <a href="/assets/videos/projects/wlr/isaaclab_path_tracking_20261206.mp4">Watch the Isaac Lab demonstration</a>.
    </video>
    <span class="caption">Native Isaac Lab simulation: acceleration, cornering, and learned braking along the RSL reference path.</span>
</div>

#### Gazebo / ROS 2

<div class="project-figure">
    <video id="wlr-gazebo-video" controls playsinline preload="none" width="1280" height="720" poster="/assets/img/projects/wlr/gazebo_path_tracking_20261206.jpg" aria-label="Wheeled-legged MoE policy deployed through ROS 2 in Gazebo">
        <source src="/assets/videos/projects/wlr/gazebo_path_tracking_20261206.mp4" type="video/mp4">
        <a href="/assets/videos/projects/wlr/gazebo_path_tracking_20261206.mp4">Watch the Gazebo demonstration</a>.
    </video>
    <span class="caption">Native Gazebo simulation: the same TorchScript policy executes through the ROS 2 controller, including a controlled stop after the finish.</span>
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
