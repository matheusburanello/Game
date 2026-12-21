# A Última Trincheira

Jogo de estratégia e sobrevivência ambientado na Frente Ocidental da Primeira Guerra Mundial, em 1916. O jogador acompanha uma companhia britânica nas trincheiras, com soldados individuais, autonomia, relações humanas, moral, necessidades, combate, logística e comando tático.

## Estado do projeto

- **Versão em desenvolvimento e teste:** V16.0, em `versions/v16.0/ultima-trincheira-v16.0.html`, na branch `v16.0-medical-integration`.
- **Última versão estável da branch principal (`main`):** V15.0, em `versions/v15.0/ultima-trincheira-v15.0.html`. A V16.0 ainda não foi aprovada nem integrada à `main`.
- **Versões preservadas:** V14.1, V14.2 e V15.0 permanecem em seus diretórios originais.
- **V16.0:** integra o ciclo médico à simulação: ferimentos persistentes, gravidade e localização corporal, sangramento, incapacitação, primeiros socorros, evacuação assistida, triagem, fila de atendimento, consumo de materiais, tratamento, recuperação, histórico médico e registro de baixas.
- A V16.0 mantém a base visual e os sistemas de companhia, relações e combate da V15.0. É uma atualização de mecânicas, não a reconstrução visual planejada para V20.
- O jogo continua sendo um protótipo autocontido em HTML/JavaScript, sem backend. As campanhas são salvas no armazenamento local do navegador e podem ser exportadas/importadas em JSON.

## Executar

O arquivo `index.html` nesta branch direciona para a V16.0 em desenvolvimento. Para abrir uma versão específica diretamente:

- V16.0 (em teste): `versions/v16.0/ultima-trincheira-v16.0.html`
- V15.0 (última estável na main): `versions/v15.0/ultima-trincheira-v15.0.html`
- V14.2: `versions/v14.2/ultima-trincheira-v14.2.html`

Para executar localmente com Node.js:

```bash
npm install
npx playwright install chromium
npm run serve
```

Abra `http://127.0.0.1:4173`. Para verificar a sintaxe e executar a suíte de navegador, use `npm test`. Consulte `docs/LOCAL-TESTING.md`.

## Validação da V16.0

A estrutura de testes inclui verificações de inicialização, Canvas, navegação entre abas e cenários médicos com Playwright. Os testes estão preparados no repositório, mas **não devem ser considerados aprovados até serem executados e seus resultados verificados**. A validação visual e funcional manual no navegador também permanece obrigatória.

## Princípios de desenvolvimento

1. Preservar versões anteriores antes de mudanças estruturais.
2. Não remover funcionalidades existentes sem autorização.
3. Comparar arquivos antes de qualquer substituição.
4. Manter compatibilidade de salvamentos por migrações explícitas.
5. Corrigir regressões antes de adicionar sistemas.
6. Registrar alterações, testes realizados e limitações no changelog e no plano de testes.
7. Não declarar uma versão aprovada sem validação técnica, visual e funcional.
8. Não fazer merge na `main` nem publicar/deploy sem autorização explícita.

## Estrutura

- `versions/` — fontes completas das versões preservadas.
- `src/` — espaço reservado para futura modularização; o jogo executável atual permanece em HTML autocontido.
- `scripts/` — servidor local e verificações.
- `tests/` — testes automatizados Playwright.
- `docs/` — arquitetura, planos, decisões, fluxo de trabalho e testes.
- `package.json` e `playwright.config.js` — configuração do ambiente local de teste.
