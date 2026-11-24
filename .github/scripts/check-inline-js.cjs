const fs = require('node:fs');
const vm = require('node:vm');

const files = ['index.html', 'signaler.html', 'pilotage.html'];
let checked = 0;
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const tags = html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi);
  for (const [, attrs, source] of tags) {
    if (/\\bsrc\\s*=/.test(attrs) || !source.trim()) continue;
    new vm.Script(source, { filename: file });
    checked += 1;
  }
}
console.log(`Syntax OK: ${checked} scripts intégrés vérifiés.`);
