const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const gamePath = path.resolve(__dirname, '../versions/v16.0/ultima-trincheira-v16.0.html');
const html = fs.readFileSync(gamePath, 'utf8');
const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)];

if (scripts.length === 0) {
  console.error('Nenhum bloco JavaScript foi encontrado no HTML.');
  process.exit(1);
}

let failed = false;
scripts.forEach((match, index) => {
  const result = spawnSync(process.execPath, ['--check', '-'], {
    input: match[1],
    encoding: 'utf8'
  });
  if (result.status !== 0) {
    failed = true;
    console.error(`Erro de sintaxe no bloco JavaScript ${index + 1}:`);
    console.error(result.stderr || result.stdout);
  }
});

if (failed) process.exit(1);
console.log(`Sintaxe JavaScript válida: ${scripts.length} bloco(s) verificado(s).`);
