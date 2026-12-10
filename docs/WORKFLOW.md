# Fluxo obrigatório de desenvolvimento

A partir deste acordo, toda solicitação do usuário que altere, amplie, corrija ou gere o jogo deve produzir um arquivo-fonte executável correspondente à versão entregue.

## Regra principal

**Nenhuma versão é considerada entregue sem seu arquivo-fonte.**

Para cada versão ou correção:
1. Partir da última versão-fonte arquivada no repositório.
2. Preservar as funcionalidades existentes, salvo mudança solicitada e documentada.
3. Implementar a alteração solicitada.
4. Salvar o jogo completo em um arquivo executável versionado.
5. Registrar a mudança no changelog.
6. Validar sintaxe, inicialização e testes de regressão viáveis.
7. Fazer commit no GitHub.
8. Entregar ao usuário o link do arquivo-fonte e, quando disponível, uma forma de executar/baixar o jogo.

## Formato dos arquivos

Enquanto o jogo for um protótipo autocontido:
- `versions/vXX/` contém o HTML completo daquela versão.
- O nome do arquivo deve identificar a versão, por exemplo `ultima-trincheira-v15.html`.
- Não sobrescrever versões antigas.

Quando a arquitetura modular estiver madura:
- `src/` contém os módulos mantidos.
- `versions/vXX/` continua contendo um artefato executável da versão entregue, ou um pacote/tag reproduzível com instruções claras.

## Correções pequenas

Correções como V14.1, V14.2 etc. também recebem arquivo próprio. Nunca depender apenas do código dentro de uma mensagem ou bloco interativo.

## Persistência do jogo

Separar sempre:
- código-fonte do jogo (HTML/JS/CSS);
- dados da campanha (JSON exportado pelo jogo).

Um backup de campanha não substitui o código-fonte.

## Validação e transparência

- Não afirmar que o arquivo foi testado se apenas foi gerado.
- Não afirmar que o commit foi feito antes de confirmar o resultado do GitHub.
- Informar limitações conhecidas e testes pendentes.
- Se não for possível recuperar o código anterior, não inventar uma cópia: reconstruir a partir do último material disponível e marcar claramente o que foi reconstruído.

## Critério de conclusão

Uma entrega só está concluída quando:
- o arquivo-fonte completo está no GitHub;
- o changelog aponta para a versão;
- a validação realizada e as limitações estão descritas;
- o usuário recebe o link direto para o artefato.
