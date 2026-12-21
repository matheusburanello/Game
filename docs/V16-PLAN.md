# V16.0 — Sobrevivência, Ferimentos e Medicina de Campanha

Status: implementação inicial em andamento na branch `v16.0-medical-integration`; não aprovada para versão estável. Base: V15.0 — commit `ac54888dca2d945026ffcaf0c73b7462f010f1ea`. Fonte de trabalho arquivada em `versions/v16.0/ultima-trincheira-v16.0.html`. Validação visual/funcional em navegador ainda pendente.

Objetivo: adicionar um ciclo médico persistente à companhia sem remover ou regredir os sistemas existentes.

## 1. Princípios obrigatórios

- Preservar integralmente as versões V14.x e V15.0.
- Criar uma fonte completa e executável em `versions/v16.0/ultima-trincheira-v16.0.html`.
- Manter a estética e os sistemas de combate da V15.0; V16 é uma versão de mecânicas, não uma reconstrução visual.
- Não converter automaticamente saúde baixa ou a atividade transitória "Ferido" em diagnósticos médicos ao migrar campanhas antigas.
- Todo estado médico deve avançar pelo tempo de simulação, respeitar pausa e delta time e permanecer correto após salvar/recarregar.
- Toda transição de morte deve ser única, persistente e auditável.
- Atualizar index, README, arquitetura, changelog e plano de testes somente quando a implementação estiver pronta.
- Não publicar o jogo sem solicitação explícita.

## 2. Modelo médico

Adicionar a cada soldado um registro médico persistente, separado de `activity`. O modelo deve suportar:
- Lista de ferimentos com ID estável, tipo, gravidade, localização corporal, origem, horário de ocorrência e estado atual.
- Estados clínicos explícitos: ferido, sangrando, incapacitado, estabilizado, em evacuação, em tratamento, em recuperação, com sequela e morto.
- Sangramento, dor, mobilidade/aptidão, risco clínico e necessidade de atendimento, com limites validados.
- Histórico de intervenções e eventos médicos.
- Sequelas permanentes somente quando determinadas por regras explícitas e registradas.

A saúde agregada atual deve continuar funcionando e ser coerente com o modelo médico. Não permitir que atividade textual substitua ou apague o registro clínico.

## 3. Ciclo de atendimento

Implementar o fluxo completo:
1. Impacto de combate cria um ferimento persistente com dados coerentes com o dano recebido.
2. Ferimentos elegíveis podem causar sangramento, dor, perda de mobilidade ou incapacitação.
3. Primeiros socorros podem ser prestados por socorrista elegível, com duração, alcance/condições e consumo de suprimentos definidos.
4. O ferido pode receber ordem de evacuação e utilizar a rede de rotas já existente até o abrigo médico (nó 4).
5. O posto médico realiza triagem e tratamento com duração, prioridade e consumo de recursos.
6. Recuperação avança no tempo de campanha e pode resultar em retorno ao serviço, recuperação parcial ou sequela.
7. Morte permanente registra causa, horário e circunstâncias, atualiza contadores uma única vez e preserva o registro individual.

Não permitir que soldados clinicamente incapacitados continuem lutando ou recebendo ordens incompatíveis com sua condição. Definir comportamento autônomo razoável quando não houver ordem direta.

## 4. Socorristas, recursos e instalações

- Dar função real ao cargo existente de Socorrista.
- Definir elegibilidade, capacidade e duração do atendimento.
- Usar `S.medical` como suprimento consumível, com custos explícitos e validação para evitar valores negativos.
- Transformar o nó 4 em instalação funcional: triagem, fila/prioridade, tratamento e recuperação.
- Diferenciar primeiros socorros no campo de tratamento no abrigo.
- Evitar cura instantânea ou consumo invisível de suprimentos.

## 5. Integração com combate e companhia

- Integrar a criação de ferimentos ao ponto central de resolução de projéteis/dano.
- Manter supressão separada de incapacitação médica.
- Feridos devem afetar combate, deslocamento, moral, rotinas e disponibilidade da companhia de maneira consistente.
- Baixas e mortes devem alimentar os sistemas existentes de moral, luto, relações e relatórios, sem duplicar eventos.
- Evacuação deve reutilizar o grafo de nós, rotas e movimentação existente.
- Manter os sistemas de inimigos e combate da V15.0 operacionais.

## 6. Tempo, persistência e migração

- Sangramento, primeiros socorros, evacuação, tratamento e recuperação devem usar tempo de simulação, nunca depender da frequência de renderização.
- Pausar deve congelar processos médicos.
- Salvamento deve incluir ferimentos, filas, tratamentos, recursos, intervenções e histórico.
- Criar esquema de campanha 5 com migração explícita de V14.x e V15.0.
- Campanhas antigas recebem registros médicos vazios por padrão; não inferir diagnósticos.
- Rejeitar ou avisar sobre esquemas futuros em vez de rebaixar silenciosamente a versão.
- Testar migração repetida, exportação/importação, autosave, reload, tratamentos em andamento e morte permanente.
- Resolver a normalização de campos opcionais legados, incluindo `legacyEnemyCounter:null`, sem converter null em zero indevidamente.
- Definir comportamento de projéteis em voo e combate ativo ao salvar/carregar para impedir dano ou tratamento duplicado.

## 7. Interface

Adicionar informações médicas sem sobrecarregar o mapa:
- Indicador visual de condição médica do soldado selecionado.
- Lista de ferimentos e gravidade.
- Estado de sangramento/incapacitação.
- Necessidade de primeiros socorros ou evacuação.
- Estado do posto médico, fila e suprimentos.
- Histórico/relatório de atendimento e baixas.

A interface deve preservar seleção, ordens e painéis atuais da V15.0.

## 8. Fases propostas da V16.x

- V16.0: modelo médico persistente, ferimentos gerados pelo combate, sangramento, incapacitação, primeiros socorros e fluxo básico de evacuação/tratamento.
- V16.1: correções e balanceamento após testes, sem adicionar sistemas não validados.
- V16.2: recuperação, sequelas e histórico médico ampliado, se não couberem com segurança na V16.0.
- V16.3: integração final, compatibilidade, otimização e testes de regressão, se necessário.
- Encerramento V16: somente após testes aprovados e commit arquivado.

Os incrementos são condicionais: não criar versões vazias ou artificiais. Cada versão publicada deve conter uma mudança executável, completa, testada e arquivada.

## 9. Critérios de aceite

- Um impacto pode gerar ferimento persistente e estado clínico coerente.
- Sangramento e incapacitação evoluem pelo tempo de simulação e param quando pausado.
- Primeiros socorros consomem recursos e registram a intervenção.
- Evacuação usa rotas existentes e chega ao abrigo médico.
- O posto médico executa tratamento com fila/prioridade e sem cura instantânea.
- Recuperação e sequelas seguem regras determinísticas e persistem.
- Morte é registrada uma única vez e não pode ser revertida por ordens comuns.
- Moral, relações, luto, combate e relatórios recebem eventos sem duplicação.
- Salvamento, exportação, importação e reload preservam integralmente o estado médico.
- Campanhas V14.x/V15.0 migram sem perder dados antigos.
- Testes de regressão confirmam que seleção, rotas, ordens, combate, pausa, inimigos e interface continuam funcionais.
- Console sem erros críticos; fonte completa arquivada no GitHub e commit identificado.

## 10. Limites desta especificação

Este documento registra o escopo e os critérios de aceite. Não autoriza, por si só, alterações no código do jogo. A implementação começa na V16.0 e deve seguir o fluxo de versionamento documentado em `docs/WORKFLOW.md`.


## 11. Progresso de implementação — 15 de dezembro de 2026

- Integrado o processamento de ordens médicas ao ciclo de frames, com avanço de primeiros socorros e tratamento por delta time.
- Adicionada aba Medicina com feridos, condição clínica, socorrista disponível, materiais, fila e ações de primeiros socorros/evacuação.
- Adicionados indicadores visuais de socorrista (braçadeira branca e cruz vermelha, além do símbolo acima do soldado) e marcador de ferimento ativo.
- Corrigida migração para manter versão 16.0/esquema 5, rejeitar esquemas futuros e normalizar campos médicos persistentes.
- Salvamento/carregamento agora preserva ferimentos, fila, mortes, histórico médico individual e sequência de IDs; registros de baixa duplicados são deduplicados; corrigida conversão indevida de `legacyEnemyCounter: null`.
- Incapacitação do paciente não cancela indevidamente a própria evacuação; ordens do socorrista incapacitado são canceladas.
- Adicionado histórico médico individual de intervenções/eventos e registro de baixas na aba Medicina.
- **Estado:** integração inicial implementada; testes em navegador real e balanceamento permanecem pendentes. Esta branch não representa aprovação estável.


## 12. Correções de auditoria — 15 de dezembro de 2026

- Ordens coletivas agora preservam soldados bloqueados por atendimento médico; a diretriz é aplicada aos demais integrantes e o relatório informa quantos foram preservados.
- O cancelamento de uma ordem médica encerra de forma coordenada as rotas do paciente e do socorrista, fixa suas posições em nós válidos e restaura estados clínicos/atividades compatíveis.
- A importação valida IDs de soldados antes de alterar a campanha em memória, incluindo IDs implícitos por índice, e rejeita colisões em vez de renumerar silenciosamente referências usadas por filas médicas e relações.
- A reconciliação de baixas impede que um soldado com registro de morte seja restaurado como vivo; soldados legados já mortos sem registro individual recebem uma anotação neutra, sem inventar causa ou horário. O contador de baixas não fica abaixo do número de registros individuais válidos.
- Registros de morte que apontam para soldados inexistentes são descartados durante a importação.
- **Validação destas correções:** revisão de código e atualização da fonte na branch. Testes automatizados pós-correção e execução em navegador ainda pendentes; não considerar estas mudanças aprovadas até a execução dos testes.


## 13. Sincronização do projeto com a V16.0 — 20 de dezembro de 2026

- O ponto de entrada `index.html` nesta branch agora abre a V16.0 de desenvolvimento; links de fallback mantêm acesso direto à V15.0 estável e à V14.2.
- `README.md`, `docs/ARCHITECTURE.md` e `replit.md` foram alinhados com a fonte V16.0, o esquema médico 5, o ambiente Node.js/Playwright e o estado real de validação.
- A V15.0 continua sendo a última versão estável na `main`; esta atualização não faz merge, não altera a `main` e não publica/deploy o jogo.
- **Estado:** sincronização documental e ponto de entrada concluídos nesta branch. Testes locais/Chromium e validação visual/funcional continuam pendentes; V16.0 não aprovada.


## 14. Correção de recuperação parcial — 20 de dezembro de 2026

- A recuperação não encerra mais como concluída enquanto a saúde estiver abaixo de 100%.
- Ao terminar o período inicial com saúde incompleta, o soldado permanece em recuperação e recebe um novo temporizador proporcional à saúde que falta, mantendo ferimentos no estado `recovering`.
- Ferimentos só são resolvidos, o estado muda para `recovered` e o soldado retorna ao serviço quando a saúde integral é restaurada.
- **Validação:** correção aplicada à fonte e cenário documentado no plano de testes. Execução automatizada e teste em navegador permanecem pendentes.
