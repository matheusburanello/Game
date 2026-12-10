# A Última Trincheira

Projeto de jogo de estratégia e sobrevivência ambientado na Frente Ocidental da Primeira Guerra Mundial, em 1916.

## Objetivo

Simular uma companhia britânica nas trincheiras, com soldados individuais, autonomia, relações humanas, moral, fadiga, fome, estresse, combate, logística e comando tático.

## Estado do projeto

- Protótipo interativo desenvolvido em versões iterativas na conversa do projeto.
- Última versão trabalhada: **V14.1 — Movimentação fluida**.
- A conexão com este repositório foi estabelecida para centralizar o código-fonte, documentação e histórico.
- **Importante:** os protótipos executados na conversa ainda precisam ser incorporados como arquivos-fonte versionados. Este repositório não deve ser tratado como contendo o jogo executável até essa importação ser concluída.

## Princípios de desenvolvimento

1. Preservar versões anteriores antes de mudanças estruturais.
2. Separar simulação, renderização, IA, combate, relações, mundo e persistência.
3. Manter compatibilidade de salvamentos sempre que possível.
4. Corrigir regressões antes de adicionar novos sistemas.
5. Testar funcionalidades essenciais a cada versão.
6. Não declarar um sistema concluído sem implementação e validação.

## Estrutura planejada

- `src/` — código-fonte do jogo.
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

Importar o código executável da V14.1 para este repositório, validar sua execução e então separar os módulos gradualmente, sem perder funcionalidades.
