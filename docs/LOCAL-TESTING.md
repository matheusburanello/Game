# Ambiente local de testes — A Última Trincheira

Este ambiente permite executar e testar a V16.0 sem Replit. O GitHub continua sendo a fonte oficial do código.

## Requisitos

- Node.js 20 ou superior (preferencialmente versão LTS).
- Git.
- Conexão com a internet na primeira instalação das dependências e do navegador Playwright.

## Preparação inicial

Na pasta do repositório, confira se está na branch de desenvolvimento:

```bash
git switch v16.0-medical-integration
npm install
npx playwright install chromium
```

## Comandos

Verificar a sintaxe dos blocos JavaScript do HTML:

```bash
npm run check:syntax
```

Executar os testes automatizados no Chromium:

```bash
npm run test:e2e
```

Executar a verificação de sintaxe e os testes de navegador:

```bash
npm test
```

Abrir o jogo manualmente no navegador:

```bash
npm run serve
```

Acesse http://127.0.0.1:4173. Para encerrar o servidor, use Ctrl+C no terminal.

## Escopo inicial

Os testes iniciais verificam sintaxe JavaScript, inicialização, renderização do Canvas, ausência de exceções não tratadas, navegação entre abas e acesso às ações da aba Medicina.

Esses testes são uma base inicial, não uma aprovação da V16.0. Os cenários médicos, combate, persistência, migração de campanhas, pausa, movimentação e regressões precisam ser ampliados e executados. Inspeção visual e testes manuais continuam necessários.

## Resultados

Não registrar testes como aprovados até que os comandos tenham sido executados e seus resultados observados. A execução local não substitui a validação visual manual.
