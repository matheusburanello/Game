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

## Persistência
- Autosave e salvamento manual.
- Exportar e importar JSON.
- Compatibilidade com esquemas anteriores suportados.
- Estado restaurado não contém rotas ou índices inválidos.

## Critério de aceite
Uma versão só é marcada como estável depois de executar os testes aplicáveis e registrar resultados. Testes ainda não executados devem permanecer explicitamente como pendentes.
