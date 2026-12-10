# Histórico de versões

## V14.1 — Movimentação fluida
Reconstruída e arquivada em `versions/v14.1/ultima-trincheira-v14.1.html`. Inclui Canvas, rede de trincheiras com rotas BFS, movimento por delta time, animação contínua, ordens, personalidade, relações, diálogos curtos, relatórios, autosave local e importação/exportação JSON. **Arquivo conferido no GitHub; teste em navegador pendente.** É uma reconstrução baseada no histórico, não uma cópia exata do código original.

## V14 — Relações e personalidade
Descrita na conversa com traços individuais, amizade, confiança, rivalidade, efeitos simplificados sobre moral/estresse, fichas individuais e diálogos curtos contextuais. O código original completo não foi preservado separadamente.

## V13 — Rede de trincheiras
Descrita na conversa com grafo de nós/conexões, busca BFS, rotas e migração de campanhas anteriores. O código original completo não foi preservado separadamente.

## V12 — Persistência
Descrita na conversa com autosave, salvar/carregar e importação/exportação JSON. O código original completo não foi preservado separadamente.

> Este changelog registra o histórico relatado no desenvolvimento conversacional. A V14.1 é uma reconstrução arquivada; a V14.2 é a versão aberta por padrão no Replit.


## V14.2
- Corrigida chamada de `ctx.fillRect` no desenho procedural do terreno: faltava o argumento de altura, o que interrompia a renderização do Canvas.
- Mantidos os sistemas e dados da V14.1; nova versão arquivada em `versions/v14.2/ultima-trincheira-v14.2.html`.
- Testes: sintaxe JavaScript, execução simulada do ciclo de desenho e abertura visual no preview do Replit passaram. Os fluxos interativos ainda precisam de testes de regressão.
