// Entry program for make.fun's news-image-20261125 bounty.
// The repository carries the finished picture as entry.png next to this file;
// the program's whole job is to place a byte-for-byte copy of it where the
// grader looks: /output/entry.png inside the sandbox, or the directory named
// by MAKEFUN_OUTPUT_DIR when run locally.
//
// Local test:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The picture travels with the repository, so the source is always the file
// sitting beside this script. Reading it once and writing the same bytes
// back keeps every run identical, which the grader requires.
const picture = readFileSync(join(here, 'entry.png'));

mkdirSync(destinationDir, { recursive: true });
writeFileSync(join(destinationDir, 'entry.png'), picture);
