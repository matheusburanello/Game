# Execução do projeto

## Versão aberta nesta branch

A branch `v16.0-medical-integration` configura o `index.html` para abrir a V16.0 em desenvolvimento: `versions/v16.0/ultima-trincheira-v16.0.html`.

A V16.0 ainda está em validação e não substitui a V15.0 como última versão estável da branch `main`. Para abrir a V15.0 diretamente, use `versions/v15.0/ultima-trincheira-v15.0.html`.

## Requisitos

O jogo é um protótipo estático em HTML/JavaScript e não precisa de backend nem de dependências de aplicação para abrir. O workflow do Replit serve a raiz do repositório na porta 5000.

## Execução local independente

O repositório também inclui Node.js e Playwright para execução e testes fora do Replit. Consulte `docs/LOCAL-TESTING.md` para instalar dependências, Chromium, iniciar o servidor local e executar a suíte.

## Persistência

A campanha é salva no armazenamento local do navegador e também pode ser exportada ou importada como JSON. Preserve os arquivos de versões anteriores em `versions/`; não substitua a V15.0 estável ao validar a V16.0.
