// rubik-solver: a 3x3x3 cube solver built on Herbert Kociemba's two-phase
// algorithm as cubejs 1.3.2 implements it (twophase.mjs, cube.mjs; MIT, see
// NOTICE). The house baseline stops at its first solution of at most 22
// moves; this entry keeps searching for shorter ones within a fixed node
// budget, which is what beats the baseline. Deterministic: the search counts
// nodes, never the wall clock, so two runs write identical bytes.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Nodes spent per cube searching for a shorter solution after the first one
// is found. At ~23M nodes/s locally this is about 1.3 s per cube, 13 s for a
// set of ten, far inside the 60 s wall even on a slower machine.
const NODES_PER_CUBE = 30000000;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  // First, the shortest solution the search finds within the node budget.
  let { moves } = solve(cube, { maxLength: 22, nodes: NODES_PER_CUBE, first: false });
  if (moves === null) {
    // Fallback: the first solution of at most 22 moves, as the baseline
    // answers. This always exists, so no instance is left unanswered.
    ({ moves } = solve(cube, { maxLength: 22, first: true }));
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
