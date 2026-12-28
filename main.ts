import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const name of readdirSync(INPUT))
  writeFileSync(join(INPUT, name).split('in').join('out'), readFileSync(join(INPUT, name)).map(n=>(n|32)%97<26?n^32:n))
