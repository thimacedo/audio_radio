# Plano de implantação e dependências

## Fase 1: inventário (sem mudança de arquivos)
Listar todos os programas, seus blocos reais, vozes titulares e substitutas autorizadas, roteiros, exemplos de episódios, máquinas, pastas, compartilhamentos, perfis de exportação e destinos. Evidência obrigatória para cada informação.

## Fase 2: endereçamento de rede
Selecionar servidor/NAS, validar UNC e permissões em duas máquinas, testar leitura/gravação e backup. Não mover acervo em massa.

## Fase 3: sequências por programa
Para cada programa, construir sequência real de blocos com duração, responsável, origem do áudio, ponto de entrada/saída, vinheta, transição, dependência de voz e condição de aprovação. Comparar roteiro, timeline e master de episódio recente.

## Fase 4: fila piloto
Escolher um episódio de baixo risco; registrar entrada, dependências, pendência de voz, regravação, revisão, aprovação e publicação. Conferir rastreabilidade e prevenção de duplicatas.

## Fase 5: padronização
Validar com responsáveis; publicar fichas definitivas, scripts de verificação **não destrutivos** e instruções de restauração. Expandir por programa, não por migração geral.

## Critérios de conclusão
- Duas estações conseguem resolver o mesmo UNC.
- Arquivos de referência têm hash idêntico em ambas.
- A edição piloto abre com mídia vinculada.
- Fila registra transições sem perda de histórico.
- Pedido de regravação chega à voz correta e volta à edição.
- Master aprovado é rastreável ao projeto e à publicação.
- Backup foi restaurado em teste.
- Procedimentos foram aprovados pelo responsável.

**Até esses testes, este documento descreve uma arquitetura-alvo, não um sistema já implantado.**
