import n from 'node:fs'
n.writeFileSync(('/input/'+n.readdirSync('/input')).split('in').join('out'), n.readFileSync('/input/'+n.readdirSync('/input')).map(d=>d^32*((d|32)-97>>>0<26)))