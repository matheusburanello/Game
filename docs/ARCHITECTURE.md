# Arquitetura do protótipo

## Estado atual

V15.0 permanece a última versão oficial estável na `main`. Uma implementação inicial da V16.0 está em desenvolvimento na branch `v16.0-medical-integration`, com fonte em `versions/v16.0/ultima-trincheira-v16.0.html`; ainda não foi aprovada nem integrada à `main`. `src/` ainda não contém módulos executáveis; o protótipo permanece em HTML autocontido. V14.1, V14.2 e V15.0 permanecem arquivadas sem alterações.

### Sistemas implementados na V15.0

- O estado da campanha usa o esquema 4. Soldados mantêm os campos existentes e recebem supressão, carregador, tempo de recarga e cadência.
- `enemies` armazena unidades inimigas identificadas, com saúde, supressão, posição, munição e comportamento simples de aproximação/disparo.
- A ordem de companhia “Engajar inimigos” inicia o combate; “Cessar fogo” interrompe novos disparos. Unidades em movimento ou descansando não disparam.
- O ciclo de combate usa o delta de tempo dos frames não pausados. Disparos criam projéteis com tempo de viagem visível; a resolução considera distância, supressão, movimento do alvo e uma heurística de cobertura.
- A cobertura aproxima-se das conexões do mapa atual. Não há visibilidade geométrica, obstáculos balísticos, armas historicamente calibradas ou simulação histórica.
- Impactos podem reduzir saúde, elevar supressão e causar baixas. A companhia consome cartuchos ao recarregar; unidades inimigas têm reserva local limitada.
- Relatórios registram engajamentos, impactos e baixas. As relações, diálogos, necessidades, rotas e ordens anteriores continuam no mesmo documento.
- Importação valida e normaliza campos, inicializa dados novos e converte campanhas V14.1/V14.2 para o esquema 4, mantendo os dados antigos; o contador antigo de inimigos fica em `legacyEnemyCounter`.
- Salvamento local, autosave e JSON exportado incluem o estado do combate. O Preview abre V15.0; V14.2 continua no caminho original.

### Limites desta etapa

A V15.0 não implementa ferimentos detalhados, recuperação/tratamento no posto médico, psicologia profunda, cadeia de comando, artilharia dinâmica, clima com efeitos, raids, assaults ou operações completas. A ordem médica anterior continua movendo soldados até o nó médico; estoque médico não é consumido. Esses limites são exibidos na interface e não são simulados.

## Módulos e responsabilidades

- `core/`: estado da campanha, relógio, ciclo de simulação e eventos (ainda não modularizados).
- `world/`: terreno, nós, conexões, pathfinding e navegação.
- `soldiers/`: identidade, atributos, necessidades, rotinas e decisão individual.
- `combat/`: destino futuro de combate, munição, supressão e baixas; a implementação atual continua embutida no HTML V15.0.
- `social/`: personalidade, relações, luto e diálogos contextuais.
- `render/`: Canvas, câmera, terreno, personagens e animações.
- `ui/`: painéis, ordens, seleção e inspeção.
- `persistence/`: serialização, autosave, importação, exportação e migrações.

## Regras técnicas

1. Preservar a separação existente entre passo do relógio, movimento/combate por delta time e renderização por frame.
2. Movimento deve usar delta time e velocidade em unidades por segundo.
3. A simulação deve ser reproduzível sempre que possível; centralizar aleatoriedade para permitir testes.
4. Sistemas devem comunicar-se por estado e eventos definidos, evitando dependências circulares.
5. Toda mudança de esquema de campanha deve incluir migração e teste de compatibilidade. V15.0 usa esquema 4 e migra campanhas V14.1/V14.2.
6. Não remover recursos existentes sem decisão explícita e registro no changelog.

## Política de versões

- Preservar cada marco estável em `versions/`.
- A cada décima versão, priorizar reconstrução visual.
- Na versão seguinte, retornar ao foco de mecânicas.
- Mudanças de mecânica devem manter a identidade visual estabelecida, salvo quando a versão for um marco visual.


### Sistemas médicos em desenvolvimento na V16.0

- O estado da campanha passa ao esquema 5, com migração de campanhas V14.x/V15.0 e rejeição de esquemas futuros.
- Soldados recebem ferimentos persistentes, localização corporal, gravidade, sangramento e estado clínico.
- A aba Medicina apresenta feridos, fila, socorrista e estoque; primeiros socorros e evacuação usam o grafo de trincheiras existente.
- O abrigo médico (nó 4) executa triagem, fila por prioridade, tratamento com consumo de materiais e recuperação temporizada.
- O estado da fila médica, ferimentos, histórico individual, mortes e sequência de IDs é serializado; a aba Medicina apresenta histórico recente e registro de baixas.
- Estes recursos estão em validação; não devem ser considerados estáveis até os testes em navegador e regressão completa.
