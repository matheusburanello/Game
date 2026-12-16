const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const gamePath = path.resolve(__dirname, '../versions/v16.0/ultima-trincheira-v16.0.html');
const html = fs.readFileSync(gamePath, 'utf8');
const openTag = html.indexOf('<script>');
const closeTag = html.lastIndexOf('</script>');

if (openTag < 0 || closeTag <= openTag) {
  console.error('Bloco JavaScript principal não encontrado no HTML.');
  process.exit(1);
}

const source = html.slice(openTag + '<script>'.length, closeTag);
const result = spawnSync(process.execPath, ['--check', '-'], {
  input: source,
  encoding: 'utf8'
});

if (result.status !== 0) {
  console.error('Erro de sintaxe no JavaScript da V16.0:');
  console.error(result.stderr || result.stdout);
  process.exit(1);
}

console.log('Sintaxe JavaScript válida: bloco principal verificado.');
