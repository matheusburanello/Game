# Plano de testes e regressão

Executar estes testes após importar o código executável e a cada nova versão.

## Inicialização
- Abrir o jogo sem erros fatais no console.
- Verificar carregamento sem campanha salva.
- Verificar recuperação de campanha válida e comportamento diante de JSON inválido.

## Movimento e navegação
- Soldado percorre conexões continuamente, sem saltos visuais.
- Duração do trajeto permanece consistente em diferentes taxas de quadros.
- Rotas inválidas não travam a simulação.
- Soldados alcançam o destino e encerram o estado de deslocamento.
- Pausar interrompe simulação e movimento; retomar continua corretamente.

## Companhia e relações
- Seleção abre a ficha correta.
- Atributos permanecem dentro dos limites definidos.
- Relações só evoluem por interações válidas.
- Diálogos são ocasionais, curtos e associados a situações plausíveis.

## Combate V15.0
- Inimigos aparecem como unidades identificáveis com saúde, posição e estado.
- A ordem de engajamento inicia disparos; cessar fogo impede novos disparos.
- Projéteis avançam e são resolvidos no tempo da simulação; pausa congela movimento, recarga, supressão e projéteis.
- Distância, cobertura derivada das trincheiras, supressão e movimento influenciam a chance de acerto.
- Carregadores recarregam usando a reserva; disparos e recargas reduzem munição; reserva vazia impede nova recarga.
- Acertos alteram saúde e supressão; impactos fatais registram baixas e atualizam os contadores.
- Ordens de descanso, defesa, posto médico e alimentação continuam disponíveis durante o ciclo.

## Compatibilidade V15.0
- Importar campanhas V14.1 e V14.2; confirmar preservação de relógio, soldados, necessidades, relações, relatórios, diálogos e suprimentos.
- Confirmar inicialização de inimigos, supressão, carregadores, projéteis e estado de combate quando ausentes no esquema antigo.
- Exportar campanha V15.0, importar novamente e recarregar a página para confirmar persistência do estado.
- Rejeitar JSON inválido e campanhas com lista de soldados vazia, excessiva ou malformada.

## Persistência
- Autosave e salvamento manual.
- Exportar e importar JSON.
- Compatibilidade com esquemas anteriores suportados.
- Estado restaurado não contém rotas ou índices inválidos.

## Critério de aceite
Uma versão só é marcada como estável depois de executar os testes aplicáveis e registrar resultados. Testes ainda não executados devem permanecer explicitamente como pendentes.

## Resultado V15.0 — 11 de dezembro de 2026

### Executado no Chromium
- A raiz do Preview redirecionou para V15.0; Canvas renderizou e a ficha de Arthur abriu ao selecionar o soldado.
- A exibição de rotas e as ordens de companhia “Manter posição”, “Descansar”, “Reforçar observação” e “Reagrupar” foram acionadas; “Reforçar observação” produziu rotas para os 12 soldados. Descanso e manutenção de posição interromperam as rotas.
- As ordens individuais de defesa, destino do posto médico e alimentação foram acionadas; alimentação consumiu uma ração.
- A ordem individual de defesa levou um soldado até o nó 6 e concluiu a rota; a ordem individual de descanso interrompeu o movimento e manteve a posição.
- Em combate, carregadores usaram a reserva, munição diminuiu, disparos e projéteis avançaram, unidades receberam dano/supressão e baixas inimigas foram contabilizadas. Em uma execução controlada foram observados 32 disparos aliados, 36 acertos totais (incluindo fogo inimigo) e 1 baixa inimiga; o estoque caiu abaixo de 100 cartuchos.
- Pausar congelou relógio, unidades, supressão, recarga e projéteis; retomar avançou o relógio. Cessar fogo impediu novos disparos.
- Exportação baixou JSON V15.0; importação, salvamento e recarga restauraram o esquema 4 e os contadores de combate.
- Campanhas salvas pelas fontes V14.1 e V14.2 foram abertas, importadas na V15.0 e migradas. Relógio, suprimentos, saúde, rota válida, relações, relatórios e diálogos foram verificados; o contador antigo foi mantido em `legacyEnemyCounter`.
- JSON com lista de soldados vazia foi recusado e não substituiu a campanha existente.

### Checagens estáticas
- `node --check` validou o JavaScript embutido e `git diff --check` não encontrou erros de whitespace.
- As fontes de `versions/v14.1/` e `versions/v14.2/` foram comparadas com a branch de base e permanecem idênticas.

### Console e limitações observadas
- V15.0 abriu sem erros de JavaScript nem respostas HTTP com erro. V14.2 também abriu sem erro durante a verificação.
- A V14.1 preservada ainda lança `TypeError` no Canvas porque sua chamada `fillRect` passa três argumentos; ela também solicita `/favicon.ico`, que responde 404. Essas ocorrências pertencem à fonte V14.1 anterior e não foram modificadas.
- A cobertura de V15.0 é uma heurística por distância às conexões do mapa, não simulação balística. Tratamento médico, ferimentos detalhados e os demais sistemas adiados não foram testados porque não foram implementados.


## Verificações V16.0 — 15 de dezembro de 2026 (ambiente local simulado)

### Passaram no harness Node com DOM/Canvas simulados
- JavaScript embutido validado por `node --check`.
- Migração de campanha V15.0/esquema 4 para V16.0/esquema 5.
- Aba Medicina e ações de primeiros socorros renderizadas.
- Ordem de primeiros socorros criada, socorrista deslocado, atendimento concluído e um material médico consumido.
- Ordem de evacuação criada, paciente e socorrista chegaram ao nó 4, tratamento iniciado/concluído e dois materiais médicos consumidos.
- Estado de ordem médica em andamento preservado após salvar/carregar.
- Campo `legacyEnemyCounter: null` não é convertido indevidamente em zero quando não existe valor substituto.
- Baixa por sangramento registrada uma única vez; contador de baixas atualizado.
- Histórico médico individual e registro de baixas aparecem na interface e persistem após salvar/carregar.
- Registros duplicados de morte para o mesmo soldado são deduplicados durante a importação.
- `legacyEnemyCounter: null` e `enemy: null` permanecem nulos quando não existe contador numérico substituto.
- Deterioração clínica durante o atendimento não cancela a evacuação do paciente; a rota médica continua até o abrigo.
- Campanha com esquema futuro rejeitada.

### Pendentes / não cobertos
- Teste visual em navegador real: pendente; tentativa de Chromium headless neste ambiente não concluiu a captura.
- Regressão completa de seleção, câmera, rotas, combate, projéteis, pausa, exportação/importação e autosave em navegador real: pendente.
- Testes de acessibilidade, responsividade em telas pequenas e balanceamento clínico: pendentes.
- O harness simulado verifica lógica e integração básica, mas não substitui teste real de navegador.


## Regressão específica após correções médicas — pendente de execução

- Emitir uma ordem de evacuação e aplicar “Descansar”, “Manter posição”, “Reforçar observação” e “Reagrupar”; confirmar que paciente e socorrista mantêm o atendimento e a rota médica.
- Cancelar uma ordem durante aproximação, primeiros socorros e evacuação; confirmar que ambos param em nós válidos, não mantêm referências de ordem e podem receber novas ordens compatíveis.
- Incapacitar ou eliminar o socorrista durante o atendimento; confirmar cancelamento coordenado, ausência de rota órfã e estado clínico consistente do paciente.
- Importar campanha com IDs duplicados explícitos e com colisão entre ID explícito e ID implícito; confirmar rejeição sem alterar o estado atual.
- Importar campanha com soldado vivo e registro de morte correspondente; confirmar que a baixa prevalece.
- Importar campanha com soldado morto sem registro individual; confirmar criação de registro legado neutro, sem causa inventada.
- Importar registro de morte que referencia soldado inexistente; confirmar descarte.
- Confirmar que o contador de baixas não fica abaixo dos registros individuais válidos.
- Repetir exportação/importação e reload após cada cenário.

Status: os itens acima ainda não foram executados após as correções de 15/12/2026. Testes em navegador real continuam pendentes.


## Testes de navegador preparados — 20 de dezembro de 2026 (pendentes de execução)

Arquivo: `tests/medical-flow.spec.js`.

- Preparar campanha de teste com um ferimento moderado ativo e socorrista disponível, sem alterar os dados de campanha reais do usuário.
- Primeiros socorros: verificar solicitação, conclusão, registro no histórico e estabilização do sangramento.
- Evacuação com paciente já no nó do abrigo: verificar transição para triagem/tratamento, consumo de materiais, conclusão e início da recuperação sem cura instantânea.
- Os testes são executados em Chromium pelo Playwright e ainda precisam ser rodados em uma instalação local com `npm install` e `npx playwright install chromium`.

O teste de fumaça também foi ajustado para corresponder à interface real da V16.0: aba Medicina vazia, Canvas com ID `map` e navegação pelas abas existentes.

**Status:** testes preparados no repositório; não executados nesta etapa. Não considerar aprovados.


## Recuperação médica — regressão adicionada em 20/12/2026 (pendente)

- Iniciar recuperação de um soldado com saúde abaixo de 100%; ao terminar o primeiro período, confirmar que ele permanece em estado `recovering`, com atividade de recuperação e temporizador recalculado para a saúde restante.
- Confirmar que os ferimentos não são marcados como resolvidos enquanto a saúde estiver abaixo de 100%.
- Confirmar que a recuperação só passa para `recovered`, encerra os ferimentos em recuperação e libera o retorno ao serviço quando a saúde chega a 100%.
- Salvar e recarregar durante a recuperação prolongada; confirmar persistência de saúde, ferimentos e temporizador.

Status: correção implementada na fonte; regressão ainda não executada.
