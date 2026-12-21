# Arquitetura — A Última Trincheira

## Estado das versões

- **V15.0:** última versão estável na branch `main`.
- **V16.0:** versão em desenvolvimento na branch `v16.0-medical-integration`, com fonte executável em `versions/v16.0/ultima-trincheira-v16.0.html`. Ainda não aprovada nem integrada à `main`.
- **V14.1, V14.2 e V15.0:** fontes preservadas nos respectivos diretórios.
- O protótipo executável continua em um HTML autocontido; `src/` ainda não representa a implementação modular do jogo.

## Sistemas herdados da V15.0

- Companhia de soldados individuais, identidade, funções, atributos, necessidades, moral, estresse, fadiga e fome.
- Relações, diálogos contextuais, luto e relatórios.
- Mapa de trincheiras baseado em nós e conexões, navegação e rotas.
- Combate com inimigos identificados, munição, recarga, projéteis temporizados, dano, supressão e baixas.
- Canvas, câmera, seleção, ordens, interface e persistência local.

## Sistemas médicos da V16.0

### Modelo individual

- Ferimentos persistentes com identificador, origem, causa, localização corporal, gravidade, horário, sangramento e estado.
- Estado clínico separado da atividade textual do soldado.
- Histórico médico individual, sequência de identificadores e registro de baixas.
- Incapacitação e morte permanente reconciliadas com o estado da campanha.

### Fluxo de atendimento

- O cargo existente de Socorrista é usado para prestar atendimento.
- Primeiros socorros no campo consomem um material médico e estabilizam sangramentos elegíveis.
- Evacuação assistida utiliza a rede de nós e conexões existente até o abrigo médico (nó 4).
- O abrigo realiza triagem e fila por prioridade.
- Tratamento consome dois materiais médicos, possui duração e inicia recuperação temporizada.
- Paciente e socorrista têm ordens médicas coordenadas; cancelamentos e ordens coletivas precisam preservar a integridade desse fluxo.

### Tempo e persistência

- O ciclo médico é atualizado pelo delta time no loop de simulação.
- A pausa interrompe o avanço médico.
- Ferimentos, histórico, fila, ordens, recursos e baixas fazem parte do estado serializado.
- O esquema de campanha V16.0 é o esquema 5, com migração de campanhas anteriores e rejeição de esquemas futuros.
- A chave de armazenamento permanece compatível com a campanha existente para permitir migração e continuidade.

## Ambiente de teste independente

- Node.js executa scripts de verificação e o servidor estático local.
- Playwright automatiza testes no Chromium.
- `tests/smoke.spec.js` verifica inicialização, Canvas e navegação.
- `tests/medical-flow.spec.js` cobre primeiros socorros e o caminho de evacuação/tratamento.
- Os cenários de navegador estão preparados, mas sua execução local ainda precisa ser confirmada. Não inferir aprovação a partir da existência dos testes.
- Testes automatizados não substituem inspeção visual e testes manuais de combate, movimento, persistência e regressão.

## Limites conhecidos e pontos de validação

- A cobertura dos testes ainda é parcial: cancelamento em todas as fases, incapacitação/morte do socorrista, múltiplos feridos, concorrência da fila, pausa, save/load durante atendimento e regressões de combate precisam de testes específicos.
- Recuperação, sequelas e aptidão após tratamento precisam de avaliação de balanceamento.
- O jogo ainda não foi modularizado; mudanças estruturais devem preservar o HTML executável completo.
- A V16.0 permanece em validação; não declarar estabilidade até a suíte e a inspeção funcional/visual serem concluídas.

## Regras arquiteturais

1. Separar estado clínico de atividade textual.
2. Usar delta time para processos contínuos e respeitar pausa.
3. Evitar duplicidade de transições de morte, consumo de recursos ou eventos médicos.
4. Validar IDs, rotas e estruturas de campanha antes de mutar o estado carregado.
5. Manter compatibilidade explícita por versão de esquema.
6. Não remover mecânicas aprovadas sem autorização e registro.
7. Preservar versões e revisar diffs antes de aceitar substituições.
