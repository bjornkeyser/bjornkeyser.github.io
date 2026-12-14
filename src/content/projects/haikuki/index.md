---
title: Haikuki
kind: creative
date: 2022-11-02
summary: A cookie recipe book written by an evolutionary algorithm that pairs ingredients by the flavour molecules they share.
cover: ./cover.png
featured: true
with: [Zoë Breed, Hendrik Scheeres]
tech: [Python, Evolutionary algorithm, Molecular flavor pairing]
tags: [Python, evolutionary algorithms, book, code, design, chemistry, creativity, dataviz, emergence]
links:
  - label: Code (Colab)
    url: https://colab.research.google.com/drive/1B9uzvzcdjioTPdFDzZIzZn1isaGozVzW?usp=sharing
book:
  - ./page-1.jpeg
  - ./page-2.jpeg
  - ./page-3.jpeg
  - ./page-4.jpeg
  - ./page-5.jpeg
  - ./page-6.jpeg
  - ./page-7.jpeg
  - ./page-8.jpeg
---

This project focuses on developing an algorithm to generate cookie recipes. A unique aspect of this project is that it makes use of the volatile organic compounds (VOCs) in the ingredients, as they are responsible for flavor perception. The metric of overlapping VOCs allows us to determine the relative affinity of ostensibly dissimilar ingredients.

Because there are so many combinations possible we have used computational power, more specifically an evolutionary algorithm, to narrow down this infinite field of flavor pairing possibilities. This frees up human time which can be better used for tweaking and testing the newly created flavor pairings. Additional operators such as recipe length, texture balance, category variety, and uniqueness of a recipe were used to optimize the recipe.

In other words, in this recipe book you will find recipes that are generated with an evolutionary algorithm based on the theory of molecular chemistry, to create combinations that do not seem like they would go together but turn out to be spectacular new taste sensations.
