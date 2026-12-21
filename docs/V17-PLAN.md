# V17.0 — Reconstrução gráfica 3D isométrica

## Objetivo

Iniciar a evolução visual de **A Última Trincheira** para um campo de batalha 3D isométrico estilizado, com profundidade, relevo, materiais, iluminação, sombras, soldados animados e câmera controlável. A V17.0 começa como uma prova de viabilidade isolada; não substitui nem modifica a simulação validada da V16.0 até cumprir os critérios deste documento.

## Base e preservação

- Base de desenvolvimento: branch `v16.0-medical-integration`, após a correção de recuperação médica de 20/12/2026.
- Esta branch: `v17.0-3d-isometric-renderer`.
- A `main` e a V15.0 permanecem intocadas.
- A fonte V16.0 permanece preservada e não deve ser editada diretamente para construir o protótipo gráfico.
- Não remover nem simplificar combate, medicina, rotas, autonomia, moral, relações, persistência ou interface funcional.
- Não publicar/deploy sem autorização explícita.
- Replit indisponível até 09/01/2027 conforme informação do usuário; até lá, priorizar arquitetura, protótipo isolado e testes locais possíveis. Validação visual final no Replit continua obrigatória quando estiver disponível.

## Direção visual

- Câmera isométrica com perspectiva suave, ângulo legível e zoom.
- Terreno de lama e terra com variação de altura, crateras e marcas de artilharia.
- Trincheiras britânicas de 1916 em zigue-zague, com taludes, paredes de terra, sacos de areia, madeira, escadas, abrigos e postos.
- Arame farpado, crateras, estacas, equipamentos e elementos de ambientação.
- Soldados britânicos reconhecíveis, escala consistente, animações de espera, caminhada, combate e ferimento.
- Iluminação atmosférica, sombras, neblina, fumaça, chuva, explosões e efeitos de projéteis.
- Interface de estratégia permanece legível sobre a cena; seleção, rotas e ordens devem ter feedback visual claro.
- Fidelidade histórica: Frente Ocidental, França, 1916; não introduzir elementos anacrônicos sem decisão registrada.

## Estratégia técnica

1. Separar a simulação da camada de apresentação. A simulação continua sendo a autoridade sobre posição, saúde, estado médico, atividade, munição, moral, ordens e resultados do combate.
2. Avaliar Three.js/WebGL como renderizador 3D do navegador. Confirmar compatibilidade com os navegadores-alvo, custo de dependência, desempenho e capacidade de renderizar no Replit antes de comprometer a migração.
3. Criar uma cena de prova de conceito isolada, com terreno, um segmento de trincheira, um abrigo, um soldado e câmera isométrica.
4. Definir adaptador de leitura da simulação para a cena; o renderizador não altera estados do jogo nem executa regras de combate/medicina.
5. Só depois da prova de conceito integrar seleção, movimento e rotas. Em seguida, combate, projéteis, efeitos, marcadores médicos e interface.
6. Manter fallback para V16.0 até a aprovação da nova camada visual.

## Fases

### V17.0-A — Prova de conceito visual
- Cena 3D isolada e executável.
- Câmera isométrica, zoom e pan.
- Terreno com material de terra/lama.
- Trincheira em zigue-zague com paredes e sacos de areia.
- Um abrigo e objetos de escala.
- Um soldado placeholder com escala e sombra coerentes.
- Controles básicos de câmera.
- Teste de desempenho e adaptação ao tamanho da tela.

### V17.0-B — Kit de ambiente
- Modularizar segmentos de trincheira, curvas, cruzamentos, escadas e abrigos.
- Criar paleta de materiais e regras de composição procedural.
- Adicionar crateras, arame farpado, madeira, sacos de areia e detritos.
- Garantir que o layout 3D represente o grafo de nós/conexões existente sem alterar a lógica de rotas.

### V17.0-C — Soldados e integração
- Modelos/representações de soldados e inimigos.
- Animações de espera e caminhada; estados adicionais conforme desempenho.
- Vincular posições e atividades visuais ao estado real da simulação.
- Seleção, inspeção, rotas e ordens.
- Marcadores de feridos e socorrista compatíveis com a medicina da V16.0.

### V17.0-D — Atmosfera e combate
- Iluminação, sombras, névoa e clima.
- Fumaça, disparos, projéteis, impactos e explosões.
- Feedback de supressão, ferimentos, evacuação e baixas.
- Otimização de geometria, materiais, draw calls e efeitos.

## Critérios de aceite

- A cena abre sem erros e se adapta a diferentes dimensões de tela.
- Câmera, zoom, pan e seleção funcionam sem bloquear a interface.
- Trincheiras e estruturas são legíveis em diferentes níveis de zoom.
- Posições e rotas mostradas correspondem aos dados da simulação.
- Renderizador não modifica dados de campanha.
- Desempenho permanece estável com a companhia completa e unidades inimigas.
- Nenhuma funcionalidade da V16.0 é removida.
- Testes automatizados, testes funcionais e inspeção visual no Replit concluídos.
- V17.0 só é aprovada após validação e autorização; protótipo visual não equivale a versão estável.

## Fora de escopo

- Não reescrever a simulação médica, combate, moral, relações ou persistência.
- Não substituir ainda o mapa completo da V16.0.
- Não fazer a reconstrução visual integral reservada à V20.0 antes de a prova de conceito e as integrações intermediárias estarem aprovadas.
- Não publicar/deploy.

## Registro inicial — 20/12/2026

- Branch V17.0 criada a partir da branch de desenvolvimento V16.0 após a correção de recuperação parcial.
- Nenhum código de jogo V16.0 foi alterado nesta branch até o momento.
- Próximo marco: implementar a prova de conceito visual isolada e medir viabilidade técnica.


## Registro de implementação — V17.0-A — 20/12/2026

- Criado protótipo isolado em `prototypes/v17-3d/index.html`, sem alterar a fonte da V16.0.
- Criado servidor dedicado `scripts/serve-v17.js` e comando `npm run serve:v17`; o servidor de testes V16 permanece inalterado.
- Cena inicial inclui terreno, trincheira em zigue-zague, sacos de areia, madeira, abrigo, crateras, estacas/arame farpado, soldado placeholder, iluminação, sombras, névoa e câmera com zoom/pan/orbita.
- Three.js 0.180.0 e OrbitControls são carregados por CDN nesta PoC; avaliar empacotamento local antes da integração.
- Não integrada à simulação; não altera campanha, save, combate ou medicina.
- Validação real em navegador e Replit permanece pendente. Estado: protótipo implementado, não aprovado.


## Registro técnico — dependência local — 20/12/2026

- Three.js fixado em 0.180.0 como dependência de produção em `package.json`.
- Import map e OrbitControls alterados para caminhos servidos pelo próprio projeto; removida dependência de CDN durante a execução.
- Servidor dedicado V17 atualizado para servir apenas o protótipo e os arquivos sob `node_modules`, com tipos MIME JavaScript e validação de caminho.
- A instalação inicial requer acesso ao registry npm (`npm install`); depois, a execução da cena não faz requisições a CDN.
- Não foi gerado `package-lock.json` porque o ambiente de edição GitHub não executa npm. Deve ser gerado e commitado ao rodar `npm install` no ambiente local/Replit.
- Testes de navegador e validação visual continuam pendentes; a alteração de arquitetura não significa aprovação da cena.
