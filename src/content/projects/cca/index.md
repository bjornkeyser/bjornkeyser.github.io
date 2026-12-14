---
title: CCA
kind: creative
date: 2022-08-10
summary: Cyclic cellular automata on the GPU. Nothing is animated; every pixel runs the same few lines of code.
cover: ./cover.png
featured: true
tech: [GLSL, Unity]
tags: [compute shaders, GLSL, Unity, emergence, code, design, cellular automata, music, visualizer, video]
video: /media/cca.mp4
images:
  - ./cca-2.png
  - ./cca-3.png
---

First baby steps in learning how to make numbers dance for me using a different programming approach, taught in Arsiliath's course on compute shaders.

This algorithm is called a Cyclic Cellular Automaton, based on Fisch, Gravner and Griffeath (1991). Simply put, these are experiments with ways in which each individual pixel runs the exact same code, doing some math involving that pixel's neighbors, which collectively can result in unexpected complex behavior.

TL;DR: nothing was animated. This is all just each pixel executing the same code, changing its color according to some rules regarding that pixel's neighbors.
