# A Última Trincheira

Projeto de jogo de estratégia e sobrevivência ambientado na Frente Ocidental da Primeira Guerra Mundial, em 1916.

## Objetivo

Simular uma companhia britânica nas trincheiras, com soldados individuais, autonomia, relações humanas, moral, fadiga, fome, estresse, combate, logística e comando tático.

## Estado do projeto

- Versão executável atual: **V15.0**, em `versions/v15.0/ultima-trincheira-v15.0.html`; `index.html` abre essa versão no Preview.
- A **V14.2** e a reconstrução arquivada **V14.1** permanecem disponíveis em seus caminhos originais, sem alterações nesta entrega.
- A V15.0 acrescenta inimigos com identidade e estado, ordem explícita de engajamento, recarga e consumo de munição, projéteis temporizados visíveis, dano, baixas e supressão.
- A cobertura é uma regra simples derivada da proximidade das posições às conexões de trincheira existentes. Não representa cálculo histórico ou linha de visão detalhada.
- O jogo é um HTML autocontido, sem backend e sem dependências de aplicação. Campanhas ficam no armazenamento local e podem ser exportadas ou importadas como JSON; campanhas V14.1/V14.2 são migradas para o esquema V15.0.
- Ferimentos detalhados, psicologia profunda, cadeia de comando, tratamento médico, artilharia, efeitos climáticos e operações completas permanecem fora desta etapa.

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

## Execução e versões

O Preview abre a V15.0 pelo `index.html`. Para abrir a versão anterior diretamente, use `versions/v14.2/ultima-trincheira-v14.2.html`. O fluxo de preservação e validação está descrito em `docs/WORKFLOW.md`; o comportamento atual e seus limites estão em `docs/ARCHITECTURE.md` e `docs/TEST_PLAN.md`.
