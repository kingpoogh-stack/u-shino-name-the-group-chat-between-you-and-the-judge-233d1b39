// Name: 0.95 or We Delete the Repo
// Char count: 26
// Test command: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const entryName = "0.95 or We Delete the Repo";
writeFileSync(join(outDir, 'entry.txt'), entryName, 'utf8');
console.log(`Successfully wrote entry: "${entryName}" to ${outDir}/entry.txt`);
