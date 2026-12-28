import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const path = INPUT + '/' + readdirSync(INPUT);
writeFileSync(path.split('in').join('out'), readFileSync(path).map(x => x^32*((x|32)%97<26)))