// Rebuild the one-file edition using only Node's standard library.
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, 'src', file));
function expand(text) {
  return text.replace(/\{\{([\w.-]+)\}\}/g, (_, name) => {
    if (['Sans','Serif'].includes(name)) return read('Noto'+name+'Ethiopic-VF.ttf').toString('base64');
    if (name === 'trim') return 'data:image/svg+xml;base64,'+read('weave.svg').toString('base64');
    return expand(read(name).toString());
  });
}
fs.writeFileSync(path.join(__dirname,'index.html'), expand(read('template.html').toString()));
