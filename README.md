# A Última Trincheira

Projeto de jogo de estratégia e sobrevivência ambientado na Frente Ocidental da Primeira Guerra Mundial, em 1916.

## Objetivo

Simular uma companhia britânica nas trincheiras, com soldados individuais, autonomia, relações humanas, moral, fadiga, fome, estresse, combate, logística e comando tático.

## Estado do projeto

- Protótipo interativo desenvolvido em versões iterativas na conversa do projeto.
- Última versão arquivada: **V14.2**, com correção na renderização do terreno.
- A conexão com este repositório foi estabelecida para centralizar o código-fonte, documentação e histórico.
- O protótipo executável está preservado em `versions/v14.2/ultima-trincheira-v14.2.html`; `index.html` abre essa versão no Replit.
- O jogo é um HTML autocontido. Não há backend nem dependências de aplicação; campanhas ficam no armazenamento local do navegador e podem ser exportadas em JSON.

## Princípios de desenvolvimento

1. Preservar versões anteriores antes de mudanças estruturais.
2. Separar simulação, renderização, IA, combate, relações, mundo e persistência.
3. Manter compatibilidade de salvamentos sempre que possível.
4. Corrigir regressões antes de adicionar novos sistemas.
5. Testar funcionalidades essenciais a cada versão.
6. Não declarar um sistema concluído sem implementação e validação.

## Estrutura atual e planejada

- `src/` — reservado para uma futura implementação modular; os módulos ainda não foram iniciados.
- `src/core/` — relógio, estado e ciclo de simulação.
- `src/world/` — mapa, trincheiras e navegação.
- `src/soldiers/` — atributos, rotinas e IA.
- `src/combat/` — combate, ferimentos e baixas.
- `src/social/` — personalidade, relações e diálogos.
- `src/ui/` — interface e comandos.
- `src/render/` — Canvas, câmera e animações.
- `src/persistence/` — salvamento, importação e migrações.
- `versions/` — marcos e versões preservadas.
- `docs/` — arquitetura, decisões e testes.
- `assets/` — recursos visuais e sonoros.

## Próximo passo técnico

Validar o protótipo em navegador e, quando necessário, separar os módulos gradualmente, sem perder funcionalidades.
