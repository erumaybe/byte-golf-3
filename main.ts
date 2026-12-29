const path = process.env.MAKEFUN_INPUT_DIR ?? '/input';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync((path + '/' + readdirSync(path)).split('in').join('out'), readFileSync(path + '/' + readdirSync(path)).map(x => x^32*(26>(x|32)%97)))