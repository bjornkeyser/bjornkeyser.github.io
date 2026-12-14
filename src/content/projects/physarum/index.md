---
title: Physarum Simulations
kind: creative
date: 2022-09-26
summary: A hundred thousand particles behaving like slime mold, each following the trails the others leave behind.
cover: ./cover.png
featured: true
tech: [C#, GLSL, Unity]
tags: [code, design, emergence, collective intelligence, Unity, compute shaders, GLSL, video, biology]
video: /media/physarum.mp4
images:
  - ./physarum-2.png
---

Some code experiments with 100k particles simulating slime mold behavior, from Arsiliath's course "Intro to Compute Shaders" on bio-inspired compute shaders. Based on the supposed algorithm behind *Physarum polycephalum* pattern formation by use of trails ([Jones 2010](https://direct.mit.edu/artl/article-abstract/16/2/127/2650/Characteristics-of-Pattern-Formation-and-Evolution)).

Basically, each particle moves and lays a trail behind it, which slowly disperses (think of a trail of smells), and at the same time steers towards where this trail is sensed the strongest. The fun and beauty lies in what complex behavior forms when having hundreds of thousands of these interact at the same time, and then playing around with the parameters to create variation.
