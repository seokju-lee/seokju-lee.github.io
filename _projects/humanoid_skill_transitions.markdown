---
layout: page
title: Learning Seamless Humanoid Skill Transitions
description: Physics-guided motion generation for seamless transitions between humanoid skills.
date: 2026-12-05
img: /assets/img/projects/humanoid_skills/skill_transitions_card.jpg
duration: "2026"
tags: [Isaac Lab, MuJoCo, Humanoid, Flow Matching, Reinforcement Learning]
category: Legged robotics
---

### Project Overview

This project studies how a humanoid can connect different skills and enter the next motion at a chosen phase, including the airborne phase of a jump. The transition must prepare the robot's momentum and contacts so that it can reach the target state and continue moving.

The resulting framework, **PhysBridge**, combines a flow-matching motion generator with a physics-based tracking policy. Both learn from simulated execution, without a dataset of transitions between skills. Experiments use a **Unitree G1**, with training in Isaac Lab, transfer evaluation in MuJoCo, and demonstrations on the physical robot.

[Paper on arXiv](https://arxiv.org/abs/2612.09024) · [Research Website](https://us03316-1.github.io/physbridge/) · [Publication Entry](/#lee2026physbridge)

### Skill Transitions in Simulation and Reality

<div class="project-figure">
    <video id="humanoid-skills-demo" controls playsinline loop muted preload="none" width="1440" height="566" style="aspect-ratio: 1440 / 566;" poster="/assets/img/projects/humanoid_skills/skill_transitions_preview.jpg" aria-label="Simulation and real Unitree G1 connecting waving and rapid turning with generated transition motions">
        <source src="/assets/videos/projects/humanoid_skills/skill_transitions.mp4" type="video/mp4">
        <a href="/assets/videos/projects/humanoid_skills/skill_transitions.mp4">Watch the skill transition demonstration</a>.
    </video>
    <span class="caption">Simulation (left) and real G1 (right): waving, a generated transition, rapid turning, and a return to waving.</span>
</div>

### Learning from Physical Execution

* **Generate:** Condition a flow-matching model on recent motion and the desired entry state in the next skill.
* **Execute and learn:** Use successfully executed transitions as training targets. Inpainted candidates explore difficult entries, while hindsight relabeling turns fall-free executions that miss their original target into additional training examples.
* **Improve together:** Alternate updates to the generator and the PPO tracking policy so that the proposed motions and their execution improve together.

<div class="project-figure">
    <a href="/assets/img/projects/humanoid_skills/framework.png">
        <img src="/assets/img/projects/humanoid_skills/framework.png" width="1672" height="941" alt="PhysBridge framework: generated candidate transitions, physical execution, successful-bridge learning, hindsight relabeling, and alternating generator and tracker training" loading="lazy">
    </a>
    <span class="caption">The original framework figure. Click to view the full-size diagram.</span>
</div>

### Evaluation

The paper reports **97.7%** success on general transitions, **87.0%** on jump-entry transitions, and **97.0%** on general transitions evaluated in MuJoCo. Success requires reaching the selected entry state within the evaluation tolerances and completing the remaining target motion without falling. Physical G1 demonstrations include jumps and transitions between expressive whole-body skills.

### Research Summary Video

<div class="project-figure">
    <video id="humanoid-skills-summary" controls playsinline preload="none" width="1280" height="720" poster="/assets/img/projects/humanoid_skills/summary.jpg" aria-label="Research summary covering humanoid skill transitions, the learning framework, comparisons, and real G1 demonstrations">
        <source src="/assets/videos/projects/humanoid_skills/summary.mp4" type="video/mp4">
        <track kind="captions" label="English" src="/assets/videos/projects/humanoid_skills/summary-en.vtt" srclang="en">
        <a href="/assets/videos/projects/humanoid_skills/summary.mp4">Watch the research summary video</a>.
    </video>
    <span class="caption">The original research video (3:13), with English narration and optional captions: motivation, method, simulation comparisons, and hardware demonstrations.</span>
</div>

Videos and the framework figure are from the [PhysBridge research website](https://us03316-1.github.io/physbridge/).
