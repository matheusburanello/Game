# Arquitetura inicial

## Estado atual

O protótipo executável V14.2 está preservado como um arquivo HTML autocontido em `versions/v14.2/`. Os módulos abaixo são a arquitetura-alvo para uma modularização futura; eles ainda não foram implementados em `src/`.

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
