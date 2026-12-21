# Histórico de versões

## V16.0 — Integração médica inicial (em desenvolvimento)
- Fonte de trabalho: `versions/v16.0/ultima-trincheira-v16.0.html`, na branch `v16.0-medical-integration`.
- Integrado o ciclo de primeiros socorros e tratamento ao delta time; adicionada interface médica e fila de atendimento.
- Adicionados indicadores visuais para socorrista e feridos; histórico médico individual e registro de baixas na aba Medicina.
- Corrigidos carregamento/migração para esquema 5, persistência da fila e registros médicos, validação básica de campanha e normalização de contador legado nulo.
- Testes automatizados em harness Node com DOM/Canvas simulados: migração V15.0 para esquema 5, aba médica, criação/conclusão de primeiros socorros, consumo de suprimentos, evacuação/tratamento, persistência da fila, rejeição de esquema futuro e registro único de morte, histórico médico individual e deduplicação de registros de baixa passaram.
- `node --check` passou para o JavaScript embutido.
- **Pendente:** abertura e validação visual/funcional em navegador real (Replit/Chrome), testes de regressão de todas as mecânicas V15.0 e balanceamento. Não aprovada como versão estável; branch ainda não integrada à `main`.


## V15.0 — Primeiro ciclo funcional de combate
- Criada `versions/v15.0/ultima-trincheira-v15.0.html` a partir da V14.2; as fontes V14.1 e V14.2 foram mantidas intactas.
- Adicionadas cinco unidades inimigas com identidade, posição, saúde, supressão, munição e comportamento básico de aproximação e disparo.
- Adicionadas as ordens “Engajar inimigos” e “Cessar fogo”, recarga de carregadores, consumo da reserva, projéteis com deslocamento visível, acerto probabilístico, dano, supressão e baixas. Descanso e manutenção de posição interrompem rotas ativas.
- A precisão usa distância, supressão, movimento do alvo e cobertura aproximada pelas conexões de trincheira existentes; isso não pretende reproduzir balística ou doutrina histórica.
- Importação V14.1/V14.2 migra para esquema 4, normaliza os dados e preserva o antigo contador em `legacyEnemyCounter`; exportação e autosave incluem o novo estado.
- O posto médico permanece apenas como destino de movimentação. Ferimentos detalhados, tratamento, psicologia profunda, cadeia de comando, artilharia dinâmica, efeitos climáticos e operações completas estão adiados.
- `index.html` abre V15.0 e mantém V14.2 acessível pelo caminho original.
- Verificação executada no Chromium: carregamento/Canvas, seleção, rotas, ordens de companhia e individuais, combate, projéteis, munição, pausa, cessar fogo, exportação/importação, recarga da campanha e migração V14.1/V14.2 passaram. A lista detalhada e o erro preexistente da V14.1 estão em `docs/TEST_PLAN.md`.
- Checagem estática: JavaScript embutido passou em `node --check`; V14.1 e V14.2 continuam sem diferenças em relação às fontes arquivadas.
- V15.0 e V14.2 abriram sem erros de console ou de rede. Ao abrir a V14.1 preservada, Chromium ainda registra o erro conhecido de `fillRect` com três argumentos e a requisição `/favicon.ico` 404; não alterados para preservar a versão anterior.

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


## V16.0 — correções de auditoria (15/12/2026)
- Ordens coletivas deixam de interromper deslocamentos/atendimentos médicos ativos.
- Cancelamento de atendimento encerra rotas dos participantes e evita deslocamentos órfãos.
- Importação rejeita IDs duplicados (incluindo colisões com IDs legados implícitos) antes de modificar o estado da campanha.
- Registros de baixas são reconciliados com o efetivo; mortes não são revertidas por importação e baixas legadas sem detalhes recebem registro neutro.
- Registros de morte sem soldado correspondente são ignorados.
- Testes de execução e navegador destas correções permanecem pendentes.


## V16.0 — preparação de testes médicos no navegador (20/12/2026)
- Corrigidas as verificações do teste de fumaça para usar os seletores e textos realmente presentes na interface V16.0.
- Adicionados cenários Playwright para primeiros socorros e para evacuação/tratamento quando o paciente já está no abrigo médico.
- Os cenários criam uma campanha isolada de teste no armazenamento local do navegador; não usam nem sobrescrevem uma campanha real do usuário.
- **Status:** arquivos e cenários preparados; execução local e validação dos resultados pendentes.


## V16.0 — sincronização do projeto (20/12/2026)
- Atualizado o `index.html` da branch de desenvolvimento para abrir a V16.0; mantidos links para V15.0 e V14.2.
- Atualizados README, arquitetura e instruções do Replit para refletir corretamente o escopo médico e o estado de desenvolvimento da V16.0.
- Reforçado que V15.0 permanece estável na `main`, enquanto V16.0 aguarda execução dos testes e validação visual/funcional.
- Nenhuma alteração foi integrada à `main` e nenhum deploy foi realizado.


## V16.0 — recuperação médica consistente (20/12/2026)
- Corrigida a conclusão prematura da recuperação: saúde abaixo de 100% mantém o soldado em recuperação, com temporizador recalculado conforme a saúde restante.
- Ferimentos só são resolvidos e o retorno ao serviço só ocorre quando a saúde integral é restaurada.
- Adicionados casos de regressão ao plano de testes. Execução pendente; V16.0 ainda não aprovada.
