# Fluxo de desenvolvimento assistido por IA

Status: diretriz operacional proposta em 14/12/2026. Esta documentação registra a estratégia de ferramentas; não significa que qualquer ferramenta externa já esteja instalada, conectada ou validada.

## 1. Objetivo

Reduzir a dependência do Replit Agent sem interromper o desenvolvimento de **A Última Trincheira**, mantendo controle de versão, preservação de funcionalidades e validação real do jogo.

## 2. Papéis

- **ChatGPT (planejamento e revisão):** manter o contexto do projeto, organizar escopo e critérios de aceite, avaliar decisões técnicas, revisar alterações e documentar resultados.
- **Agente de código (implementação):** ferramenta escolhida para editar arquivos, executar comandos e testes e preparar alterações. Claude Code é o primeiro candidato a ser avaliado; OpenAI Codex e Cursor permanecem alternativas para comparação.
- **GitHub (fonte oficial):** armazenar código-fonte versionado, documentação, changelog e histórico de commits.
- **Ambiente de execução (Replit ou navegador local):** executar o jogo e realizar validação visual e funcional.

A escolha do agente de código ainda é provisória. Não considerar Claude Code, Codex ou Cursor conectados ao repositório até que a conexão seja configurada e testada pelo usuário.

## 3. Fluxo de trabalho

1. Consultar a documentação e identificar a última versão-fonte oficial no GitHub.
2. Confirmar o estado atual da branch e do ambiente de trabalho antes de editar.
3. Criar uma branch de trabalho para mudanças relevantes, sempre que possível.
4. Fornecer ao agente uma tarefa delimitada, com arquivos, escopo, restrições e critérios de aceite explícitos.
5. Exigir inspeção do código existente antes de qualquer substituição; preservar sistemas e funcionalidades aprovados.
6. Executar verificações técnicas e testes automatizados viáveis; registrar exatamente o que foi e não foi testado.
7. Executar o jogo no navegador e validar interface, interação, persistência e regressões. Testes automatizados não substituem a validação visual/funcional.
8. Revisar o diff antes de aceitar alterações.
9. Atualizar o arquivo-fonte versionado, changelog e documentação pertinente.
10. Fazer commit e integrar à branch principal somente após revisão e critérios de aceite atendidos.

## 4. Regras de segurança e integridade

- Não conceder autonomia irrestrita para reescrever o projeto.
- Não sobrescrever ou excluir arquivos sem comparar o conteúdo anterior e o proposto.
- Não remover funcionalidades existentes sem autorização explícita.
- Não aceitar alterações apenas porque o agente afirma que os testes passaram; solicitar comandos, resultados e evidências verificáveis.
- Não declarar teste visual realizado sem abrir e testar o jogo no navegador.
- Não declarar commit ou push concluído sem confirmar o SHA no GitHub.
- Não publicar/deploy o jogo sem solicitação explícita.
- Manter versões anteriores e permitir reversão.
- Não incluir segredos, tokens ou credenciais em prompts, arquivos ou commits.

## 5. Avaliação inicial do Claude Code

Claude Code será o primeiro candidato a um teste controlado, não uma substituição já aprovada.

O teste inicial deve:
- operar em cópia/branch de trabalho, sem alterar diretamente a branch principal;
- primeiro inspecionar o repositório e reportar estrutura, versão-base e estado do Git;
- receber uma tarefa pequena e reversível;
- mostrar o diff completo;
- executar verificações pertinentes e apresentar resultados;
- não fazer merge, push para main, publicação ou exclusão de arquivos sem autorização.

Avaliar: qualidade técnica, preservação de funcionalidades, clareza do diff, confiabilidade dos testes, facilidade de reversão, consumo/custo e estabilidade do fluxo.

OpenAI Codex e Cursor podem ser comparados posteriormente com a mesma tarefa e os mesmos critérios. Não assumir superioridade sem evidência prática.

## 6. Aplicação à V16.0

- A base oficial confirmada permanece V15.0, commit `ac54888dca2d945026ffcaf0c73b7462f010f1ea`.
- O plano médico da V16.0 permanece definido em `docs/V16-PLAN.md`.
- O plano continua sendo especificação; não declarar V16.0 implementada, testada ou aprovada sem fonte completa, revisão, testes e commit verificáveis.
- Qualquer arquivo V16.0 produzido fora do GitHub deve ser comparado com a base oficial antes de ser incorporado.
- A revisão do Canvas e a restauração/validação dos indicadores visuais médicos continuam pendentes de confirmação no ambiente executável.

## 7. Estado atual

- Replit Agent: houve tentativa de atualização, mas o encerramento/resultado não foi confirmado. Não repetir uma atualização ampla sem primeiro verificar o estado do ambiente.
- Claude Code: candidato recomendado para teste; integração ainda não confirmada.
- Codex e Cursor: alternativas identificadas; ainda não avaliadas neste projeto.
- GitHub: continua sendo a fonte oficial até que um novo commit seja confirmado.
