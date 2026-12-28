import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync(path.split('in').join('out'), readFileSync(path, 'utf8').replace(/[^\n]$/, (line) => line + '\n').replace(/[a-z]/gi, (line) => Buffer(line).map((line) => line ^ 32)));
}
