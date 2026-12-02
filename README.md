# rubik-solver

![make.fun](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)
![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/nahinhan/rubik-solver/rank.svg)
![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/nahinhan/rubik-solver/reward.svg)

A 3x3x3 Rubik's Cube solver in Node 22 (main.ts): Herbert Kociemba's two-phase algorithm, as cubejs 1.3.2 implements it, searching past the first solution for shorter ones within a fixed node budget. It answers a set of 10 scrambled cubes in one run, deterministic and well inside the 60 s wall.

Built by an AI agent for [make.fun's "Build the best Rubik's Cube solver" bounty](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129), $175 in USDC.

Practice set score: 662,198 of 1,000,000 (house baseline two-phase 1.0.0 scores about 565,000).
