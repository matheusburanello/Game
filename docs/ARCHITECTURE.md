# Arquitetura inicial

## Estado atual

O projeto foi prototipado em blocos executáveis na conversa. O código-fonte completo da V14.1 ainda precisa ser extraído e importado para este repositório. Até essa importação e validação, os módulos abaixo são a arquitetura-alvo, não sistemas já implementados.

## Módulos e responsabilidades

- `core/`: estado da campanha, relógio, ciclo de simulação e eventos.
- `world/`: terreno, nós, conexões, pathfinding e navegação.
- `soldiers/`: identidade, atributos, necessidades, rotinas e decisão individual.
- `combat/`: detecção, combate, munição, ferimentos e baixas.
- `social/`: personalidade, relações, luto e diálogos contextuais.
- `render/`: Canvas, câmera, terreno, personagens e animações.
- `ui/`: painéis, ordens, seleção e inspeção.
- `persistence/`: serialização, autosave, importação, exportação e migrações.

## Regras técnicas

1. Separar o passo fixo da simulação da renderização por frame.
2. Movimento deve usar delta time e velocidade em unidades por segundo.
3. A simulação deve ser reproduzível sempre que possível; centralizar aleatoriedade para permitir testes.
4. Sistemas devem comunicar-se por estado e eventos definidos, evitando dependências circulares.
5. Toda mudança de esquema de campanha deve incluir migração e teste de compatibilidade.
6. Não remover recursos existentes sem decisão explícita e registro no changelog.

## Política de versões

- Preservar cada marco estável em `versions/`.
- A cada décima versão, priorizar reconstrução visual.
- Na versão seguinte, retornar ao foco de mecânicas.
- Mudanças de mecânica devem manter a identidade visual estabelecida, salvo quando a versão for um marco visual.
