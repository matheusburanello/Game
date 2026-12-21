# V17.0-A — Protótipo visual 3D

Primeira prova de conceito isolada do renderizador isométrico de **A Última Trincheira**.

## Executar
- Requer Node.js 20+.
- Execute `npm run serve:v17`.
- Abra `http://localhost:4174`.
- Three.js 0.180.0 é instalado localmente com `npm install`; a cena e o OrbitControls são servidos pelo próprio projeto, sem CDN em tempo de execução.

## Controles
- Arrastar: orbitar a câmera.
- Roda do mouse: zoom.
- Shift + arrastar: pan.
- Botões no painel: zoom e reposicionamento.

## Conteúdo atual
- Terreno com variações de lama e terra.
- Trincheira em zigue-zague com piso, taludes, sacos de areia e travessas de madeira.
- Abrigo de campanha, crateras, estacas e arame farpado estilizado.
- Soldado placeholder com proporções e materiais básicos.
- Luz direcional, sombras, névoa e câmera em perspectiva isométrica suave.

## Instalação

- Execute `npm install` na raiz do repositório para instalar Three.js 0.180.0.
- Em seguida, execute `npm run serve:v17`.
- O servidor local disponibiliza o HTML e os módulos da pasta `node_modules`.

## Limites conhecidos
- É uma cena demonstrativa, ainda sem integração com o estado da campanha V16.
- Soldado é placeholder geométrico, não modelo histórico final nem animação.
- Layout da trincheira é ilustrativo e ainda não deriva do grafo real de nós/conexões.
- Three.js 0.180.0 é uma dependência local do projeto; após `npm install`, a execução da cena não depende de CDN.
- Não representa aprovação visual ou funcional da V17.0. Requer execução em navegador, testes e inspeção no Replit quando disponível.
