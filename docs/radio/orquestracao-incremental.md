# Orquestração incremental de boletins e economia de contexto

## Papel e escopo

Este documento descreve o protocolo de operação validado em uma retomada real do pipeline de boletins. Não contém arquivos de áudio, roteiros, identificadores do acervo, credenciais, caminhos locais, logs brutos ou dados pessoais. Os registros operacionais detalhados permanecem no ambiente autorizado de produção.

## Distribuição de funções

| Função | Responsabilidade |
|---|---|
| Gerenciamento | Reconciliar checkpoints, manter a fila e decidir a próxima ação. |
| Executor/editor | Sintetizar ou montar somente o que ainda falta, em uma única execução pesada. |
| Auditoria independente | Conferir cada candidato por identidade, conteúdo, integridade, níveis e decodificação; reduzir escutas a casos críticos inconclusivos. |
| RH operacional | Medir capacidade, produtividade, retrabalho e causas de bloqueio; dividir lotes disjuntos; evitar concorrência pela memória. |
| Otimização | Medir ganhos e validar mudanças em ambiente isolado. |
| Entrega | Publicar somente após gate aprovado, conferir a leitura remota e reconciliar a linha correspondente. |

Papéis não exigem processos ou modelos permanentemente ativos. São acionados por novos candidatos, mudanças reais de estado ou exceções.

## Redução de tokens sem perda de qualidade

1. Usar identidade estável de item (programa, data, número, fonte e hash) e versão de cada artefato.
2. Ler o checkpoint e a lista de gates por delta; reaproveitar transcrição, resumo, hash e recibo quando a versão não mudou.
3. Executar deterministamente checks de existência, tamanho, hash, duração, níveis e decodificação. Encaminhar aos agentes apenas os novos itens e as divergências relevantes.
4. Auditar lotes disjuntos de até cinco candidatos, sem extrapolar aprovação de uma amostra para o lote.
5. Comparar nomes, valores, datas, negações, atribuições e termos críticos com a fonte somente quando necessário. Rechecar janelas específicas antes de reemitir áudio.
6. Se o resultado estiver íntegro, não regravar. Se uma divergência for comprovada, corrigir exclusivamente o trecho afetado, preservar versões anteriores e auditar novamente o master alterado.
7. Registrar deltas compactos; não repetir logs, transcrições, instruções ou métricas estáveis. Se não houver novidade, encerrar silenciosamente.
8. Não inferir consumo ou economia de tokens. Registrar valores apenas quando a ferramenta os expuser.

## Controle de execução e processos órfãos

- Verificar PID do lock, árvore de processo, data de criação, sinais de progresso e dono da porta do serviço.
- Distinguir o wrapper de ambiente Python de seu processo filho e o sidecar de síntese de uma segunda execução.
- Um executor cujo processo pai terminou não é automaticamente um zumbi: se está avançando e pertence ao escopo, preservá-lo.
- Finalizar somente processos comprovadamente órfãos, inativos ou fora do escopo, sem interromper serviço necessário ou trabalho válido.
- Limitar a um executor pesado; iniciar outra síntese apenas após liberação do slot e verificação do checkpoint.

## Critérios de liberação

O gate técnico **não substitui** o editorial. Ambos precisam passar. A entrega somente é considerada concluída com confirmação de identidade, integridade, tamanho e, quando disponível, checksum remoto, seguida de atualização de status na linha correta, mantendo intocadas as células de fonte e as demais informações.

## Evidência inicial e limites

Em 25/12/2026, a coordenação recuperou um executor existente, preservou seus processos legítimos, reconcilou checkpoints e executou uma auditoria independente de novos candidatos. Três masters foram publicados no destino oficial com tamanho e SHA-256 remoto correspondentes ao local; as três linhas foram reconciliadas sem criar duplicatas nos envios verificados. Casos com divergências críticas permaneceram retidos.

A meta de aprovação na primeira passagem é de pelo menos 90%, com zero divergências críticas, 100% de decodificação e de leitura remota após a entrega. O ganho final de produtividade depende do lote completo e de medição comparável. Ainda não há medição confiável do consumo efetivo de tokens; não se declara porcentagem de economia.

As versões do executor permanecem em avaliação. Não consolidar ou substituir o pipeline até comprovar equivalência e ganhos no lote integral. Documentar alterações de maneira incremental, sem expor dados do acervo.


### Utilitário incremental validado

Foi implementado um utilitário local independente do executor, de leitura por padrão e persistência atômica somente mediante opção explícita. Resume o checkpoint, gate, recibos e log incremental por identidade/hash e offset, evitando ler roteiros ou transcrições na verificação rotineira.

Quatro testes automatizados passaram: entrada inalterada, alteração real sem duplicação, registro parcial sem sobrescrever estado válido e truncamento de log. No ambiente real, inicializou o estado e uma segunda leitura consecutiva produziu **zero deltas e zero releituras dos metadados**, sem novas sínteses ou transcrições. Este ganho observado é de operações de leitura; economia percentual de tokens permanece não mensurada.

### Retomada isolada após falha de armazenamento

Em caso de falha de I/O ou volume sinalizado para reparo, interromper novos trabalhos no volume afetado. Preservar originais e não iniciar reparos ou testes intensivos antes da proteção dos dados. Preparar um domínio de execução independente em armazenamento saudável e validar capacidade, saúde, código, dependências, roteiros e assets por hash; conferir que os destinos de escrita não apontam para o volume afetado. Confirmar o serviço de síntese e a ausência de executor concorrente. Recuperar clipes anteriores apenas por correspondência de identidade, texto, voz e integridade. Persistir lock, checkpoint e log local; parar em nova falha. A retomada não equivale à aprovação ou entrega do master.

Validação inicial: a preparação isolada verificou 18 arquivos, recuperou um clipe íntegro do histórico de síntese e iniciou um único executor para dois candidatos pendentes, sem acessar o volume degradado. A auditoria e a publicação ainda dependem de gates independentes. Em paralelo, cinco masters já existentes tiveram hashes remotos confirmados; continuam retidos por questões editoriais e não devem ser regravados integralmente. Duas fontes indisponíveis foram classificadas como bloqueadas, sem substituição presumida.

Quando o operador solicitar parecer periódico, relatar deltas de produção, quantidade entregue/pendente, estado do executor e bloqueios. Se não houver mudança, informar explicitamente; ainda assim evitar novas leituras do material inalterado.

### Evolução da retomada

Um master adicional foi entregue após aprovação independente, confirmação de tamanho e checksum remoto e reconciliação do status na planilha. O agregado do recorte acompanhado passou a 137 de 169 entregas, com 32 pendentes.

A retomada da síntese deve distinguir respostas binárias WAV das respostas JSON da API e confirmar o formato e a integridade antes de registrar um clipe concluído. A validação dessa distinção passou em cinco fixtures. Um clipe íntegro previamente gerado foi recuperado sem repetir a síntese, respeitando identidade, texto, voz e integridade.

#### Controle da pressão de memória

Foi constatada insuficiência de memória comprometida (commit) do Windows durante a execução. Uma reinicialização seletiva e autorizada do renderizador da interface preservou a conexão e elevou a margem de commit de 3,20 para 6,05 GiB. Após a conclusão de um novo clipe, a pressão voltou a aumentar; a descarga seletiva do modelo pelo mecanismo oficial, entre clipes, recuperou a margem de 1,468 para 6,190 GiB e permitiu iniciar o clipe seguinte. A abordagem preserva o executor único, os artefatos já validados e o checkpoint.

No ponto de verificação, quatro de onze clipes estavam válidos, sem novo erro HTTP 500. A mitigação está comprovada nesse recorte, mas não equivale à conclusão do candidato: a montagem, a auditoria independente e a liberação permanecem pendentes.

### Alternância do slot e resultados verificados

A rodada completou 17 de 17 clipes válidos, dos quais 11 foram produzidos na retomada, e montou dois masters. Um foi aprovado e entregue com tamanho, checksum remoto e status reconciliados; o outro ficou retido para correção localizada de uma URL. Não se deve reemitir o master inteiro por uma divergência pontual.

Sete recortes adicionais passaram por rechecagem ASR: dois masters existentes puderam ter o status reconciliado sem novo envio, e um permaneceu retido. Os dois recortes de acompanhamento passaram a 138 de 169 e 34 de 99 entregas, respectivamente.

A alternância de um único slot pesado entre síntese, montagem e ASR localizado permite avançar a auditoria e a conciliação durante as pausas, sem disputar memória com uma segunda síntese. Conservar os clipes aprovados e as transcrições correspondentes à versão vigente; retomar apenas o delta e tratar bloqueios pelo gate independente antes de liberar.

No fechamento da retenção remanescente, duas tomadas corrigiram exclusivamente o trecho crítico, preservando dez WAVs já válidos. O ASR confirmou o numeral; apenas a URL inconclusiva exigiu uma escuta humana de 6,16 segundos, seguida de confirmação explícita, publicação, leitura remota e reconciliação da planilha. A revisão humana por janela crítica, em vez da reescuta integral ou nova síntese, permitiu concluir a entrega com o gate preservado. Os agregados passaram a 139 de 169 e 34 de 99 entregas.

### Equivalência segura e custo de inferência

Foi validada a recuperação de um trecho já existente cuja verbalização numérica era oficialmente equivalente, sem nova síntese. A regra de reutilização deve manter a verificação estrita de números, nomes, negações, perfil de voz e demais elementos de identidade e integridade. Casos positivos e negativos foram validados; uma divergência material não pode passar por normalização permissiva.

Nas medições observadas em CPU, a inferência respondeu pela maior parcela do tempo (342–443 segundos por clipe), em contraste com a inicialização e carga de pesos (aproximadamente 5–20 segundos). Não relaxar a verificação nem iniciar concorrência pesada para compensar o tempo de inferência. Medir comparativamente qualidade e tempo somente com o slot livre e condições equivalentes.

Um candidato local atingiu oito de oito clipes válidos, com gate independente ainda pendente. Ele não integra a contagem de entregas antes da aprovação, publicação e leitura remota confirmadas.

### Recuperação incremental e validações isoladas

Após as verificações estritas de identidade e proveniência, duas entregas adicionais foram confirmadas por leitura remota. Em uma delas, a recuperação preservou oito de dez clipes válidos e exigiu somente duas novas sínteses. O limite de segurança interrompeu a execução sob pressão de memória; uma reinicialização seletiva da interface, explicitamente autorizada, preservou os demais processos e elevou a margem de commit de 4,91 para 7,21 GiB. A retomada foi então validada. Uma pausa adicional entre masters foi testada isoladamente, ainda sem validação em produção.

Um modelo ASR Small oficial foi instalado em ambiente cloud e validado apenas com uma amostra sintética offline de 10,42 segundos: a inferência levou 1,89 segundo, além do carregamento do modelo. Esse ensaio não constitui aprovação para transferir recortes ou processar conteúdo do acervo; tal uso permanece pendente de consentimento explícito.

A pausa controlada entre masters foi posteriormente validada em produção: a execução parou no limite de um master, sem lock ativo e com o modelo descarregado. O slot livre permitiu processar localmente três de três recortes ASR, reconciliar dois masters existentes sem novo envio e manter um terceiro retido. O próximo master foi retomado logo após a liberação da CPU, preservando o executor único. Três entregas adicionais foram verificadas desde o último parecer, e os agregados dos dois grupos acompanhados alcançaram 142 de 169 e 36 de 99. Nenhum recorte do acervo foi processado em ambiente cloud, pois não foi recebida autorização específica para esse uso.

### Piloto de redução de passos de inferência

A GPU integrada disponível mostrou-se incompatível com o fluxo de síntese avaliado. No piloto em CPU, a configuração de inferência foi reduzida de 32 para 16 passos apenas na requisição, preservando o pós-processamento. O fator de tempo real (RTF) caiu de 27,82 na referência para 16,20 no piloto, uma redução medida de aproximadamente 41,75%; a geração levou cerca de 250 segundos para 15,43 segundos de áudio. O gate independente aprovou conteúdo, proveniência e equivalência das métricas acústicas. Isso não demonstra identidade acústica integral nem comprova escuta humana. O piloto ainda não foi promovido à produção; a eventual adoção deve ser gradual, com critérios de aprovação e retorno à configuração anterior caso o resultado se deteriore.

Em paralelo, seis recortes ASR locais foram processados em menos de 20 segundos de CPU, com três reconciliações de masters existentes sem reenvio e duas retenções. Os agregados de acompanhamento chegaram a 142 de 169 e 39 de 99 entregas. Outro master permanece retido por divergência de uma palavra confirmada; a correção pontual ainda é necessária.

Dois pilotos adicionais com 16 passos, em perfis de voz distintos, geraram 6,429 segundos de áudio em 134,22 segundos (RTF 20,88) e 8,548 segundos em 141,504 segundos (RTF 16,55). A verificação independente aprovou fatos, negações e compatibilidade das métricas acústicas nos dois recortes. Esses resultados não demonstram audição humana ou identidade biométrica, nem permitem estimar redução percentual em relação a uma referência não medida para cada voz. Ao todo, três pilotos foram aprovados; a expansão controlada para um master candidato depende da disponibilidade de memória e da auditoria integral, sem alteração global da configuração.

A revisão pontual de outro master preservou dez clipes e corrigiu duas frases, mas a divergência permaneceu. Portanto, a versão revisada segue retida, com escuta humana solicitada. Nenhuma entrega adicional foi contabilizada nessa rodada.

### Carregamento sob demanda e retomada controlada

O carregamento antecipado dos componentes de reconhecimento e montagem foi substituído por carregamento somente quando necessário. No ensaio isolado de importação, a memória privada do processo passou de 209,72 para 21,44 MiB, uma redução de 188,28 MiB (89,8%) nesse processo, não no computador como um todo. A análise estrutural e a verificação prévia passaram, e o limite original de segurança permaneceu intacto.

A expansão controlada para um único master candidato a 16 passos foi retomada em produção, com 6,321 GiB de margem de commit e 8,072 GiB de RAM disponível antes da requisição. Os três pilotos aprovados foram preservados, sem reiniciar aplicativos. O candidato ainda depende de conclusão e gate integral. Uma reconciliação adicional de master existente foi confirmada por leitura remota; os agregados chegaram a 142 de 169 e 41 de 99 entregas, com uma entrega adicional na janela. O master que exige escuta crítica permanece retido.

### Avaliação integral da configuração reduzida

A primeira versão de um master candidato utilizou 11 clipes a 16 passos: 1.952,88 segundos de síntese para 129,745 segundos úteis de voz (RTF 15,052). A revisão exigiu uma única substituição a 32 passos, com 300,79 segundos de síntese para 10,907 segundos de voz em lugar do clipe de 8,828 segundos. Preservaram-se os dez clipes válidos e a versão anterior; a expressão de horário foi ajustada à verbalização oficial. A segunda versão obteve aprovação integral independente, mas aguarda autorização de envio e não conta como entrega.

Com o retrabalho, o tempo acumulado de síntese foi 2.253,67 segundos (37 minutos e 34 segundos) para 131,824 segundos úteis de voz (RTF 17,096). Em comparação observacional com dois masters anteriores a 32 passos (RTF 33,09 e 25,72), as reduções foram de aproximadamente 48,3% e 33,5%, respectivamente. Não se trata de teste causal controlado: voz, conteúdo e condições variam. Pausas, ASR e montagem devem ser medidos separadamente do tempo de síntese.

O candidato seguinte está em execução com configuração mista por risco editorial: sete clipes a 24 passos e três a 32. A qualidade e o tempo dessa combinação ainda dependem da conclusão e do gate independente; a configuração global permanece inalterada.

A primeira versão desse candidato de configuração mista (sete clipes a 24 passos e três a 32) alcançou um master tecnicamente válido em aproximadamente 37 minutos, mas a auditoria reteve dois trechos críticos. A segunda versão preservou oito clipes e exigiu somente duas correções a 32 passos, concluídas em 12 minutos e 29 segundos. O gate integral aprovou a versão revisada reutilizando as evidências de ASR válidas, sem nova transcrição. Há dois masters aprovados que aguardam autorização de publicação; nenhum foi contabilizado como entregue.

Quatro recortes pareados de outros masters foram revisados, sem nova baixa e com duas retenções. O candidato seguinte segue em execução com seis clipes a 24 passos e quatro a 32. A resegmentação de uma fronteira numérica preservou a união textual exata; dez de dez casos de teste do limite de segurança e da pronúncia oficial passaram. A montagem e a auditoria integral desse candidato continuam pendentes.

O candidato de seis clipes a 24 passos e quatro a 32 foi concluído em 46 minutos e 55 segundos, com dez de dez clipes válidos e aprovação integral na primeira passagem, sem retrabalho nem nova transcrição. Três masters aprovados aguardam autorização para envio e não integram as entregas confirmadas. O candidato subsequente foi preparado, mas o limite de segurança de memória impediu o início da síntese quando a margem de commit estava em 5,45 GiB. A execução pesada não foi forçada.

Durante a pausa, o slot liberado permitiu rechecagem integral dirigida com ASR Base local de sete masters existentes: cada caso tinha uma única divergência ainda não esclarecida ou ausência de marcação temporal confiável. Cinco foram reconciliados com leitura remota, sem novo envio, e dois permaneceram retidos. A abordagem integral deve ser usada apenas nesses casos justificados, não como repetição indiscriminada de transcrição. Os agregados chegaram a 142 de 169 e 46 de 99 entregas, cinco baixas verificadas na janela, preservando o gate.

A revisão dirigida foi encerrada com 13 masters avaliados no total: sete baixas confirmadas mediante leitura remota, sem novo envio, e seis retenções. A sequência foi interrompida após duas retenções consecutivas, evitando novas transcrições sem perspectiva de esclarecimento. Os agregados chegaram a 142 de 169 e 48 de 99 entregas; os três masters aprovados ainda não publicados permanecem fora dessa contagem. O próximo candidato segue pausado pelo limite de segurança de memória, com margem de commit de 5,35 GiB.

### Medição incremental de consumo de tokens

A metodologia piloto usa apenas os vetores acumulados de uso expostos pelo registro oficial de execução. Os registros repetidos ou cópias de uma mesma sessão são deduplicados por identidade e monotonicidade, sem somar snapshots cumulativos. A atribuição a um agente ou atividade depende de exclusividade comprovada e de um baseline válido, inclusive para sessões derivadas. Eventos incompletos, regressões, conflitos ou deltas que violem os limites de subconjuntos de cache e raciocínio produzem N/D no total, não estimativas; o subtotal observado permanece distinto do total definitivo.

Para uma janela horária, é necessária a diferença entre duas capturas com limites temporais e ausência de novos eventos durante cada captura comprovados pela operação, com atribuição estável e cobertura das mesmas sessões. Não se interpola, nem se atribui consumo de sessões mistas. O cache incremental pressupõe registros append-only e requer reindexação após substituições ou mutações retroativas não detectadas. A saída padrão contém somente agregados; manifestos e estados privados ficam locais, e rótulos devem ser saneados antes de divulgação.

A revisão independente da versão piloto corrigida confirmou sete de sete testes sintéticos, incluindo deduplicação, retomada incremental, evento final inválido, subconjuntos inconsistentes, atribuição exclusiva, baseline e janela entre capturas. Trata-se de validação sintética, não de medição de consumo efetivo: ainda falta validar o esquema na instalação de produção autorizada. O consumo não exposto pelo sistema, inclusive do Dot nativo, permanece N/D; percentuais de quota não são convertidos em tokens.

A instalação local da versão corrigida foi posteriormente verificada: os três arquivos corresponderam integralmente às entradas do pacote, e os sete testes sintéticos passaram novamente no ambiente de produção autorizado. A inspeção restrita aos metadados identificou nove sessões históricas, seis com registro agregado de uso positivo e nenhuma ativa; os nove registros detalhados referenciados estavam indisponíveis. Essa cobertura não permite calcular consumo atual, recuperar vetores nem atribuir tokens por agente, atividade ou janela horária. O resultado operacional permanece N/D e não deve ser confundido com consumo zero.

### Fechamento de entregas autorizadas

Um novo master de configuração mista (seis clipes a 24 passos e três a 32) obteve aprovação integral na primeira passagem: nove de nove clipes válidos em 41 minutos e 52 segundos, sem retrabalho nem nova transcrição. Após consentimento explícito para envio, quatro masters previamente aprovados foram publicados, com quatro de quatro leituras remotas confirmadas e respectivos registros reconciliados. Os agregados alcançaram 146 de 169 e 48 de 99 entregas, totalizando 194 de 268 e 74 pendentes.

O próximo master iniciou a síntese em paralelo à conferência de publicação, sem ASR pesado concorrente. O protocolo distingue aprovação de entrega: um candidato liberado pelo gate somente entra no indicador de entregas após envio autorizado, confirmação remota e reconciliação, sem dupla contagem. O custo de tokens permanece N/D, sem estimativas.

### Liberação seletiva de recursos e correção do contador incremental

Uma reinicialização seletiva e autorizada do renderizador elevou a margem de commit de 0,886 para 8,803 GiB, preservando o processo principal e o executor de conexão; o serviço de síntese já estava indisponível antes dessa ação. O fechamento normal de uma janela de navegador não essencial recuperou 0,591 GiB de margem de commit, 0,408 GiB de RAM disponível e reduziu a memória privada do navegador em 644 MiB. Processos residuais não identificados como zumbis foram preservados; não houve encerramento integral do navegador nem reinício do computador. As medições são instantâneas e não equivalem a ganho de throughput comprovado.

A correção do leitor incremental de recibos foi validada em oito de oito testes. O inventário reconciliado passou de 66 para 71 recibos; os cinco adicionais já haviam sido contabilizados nos indicadores de entregas, portanto não geraram nova baixa. Após persistir o estado, uma nova consulta retornou zero deltas e nenhuma releitura. A verificação operou apenas no volume de trabalho autorizado, preservando os demais volumes.

## Governança de projetos e efetividade dos agentes

**Política operacional em aplicação; metas iniciais provisórias.** Aplicável a agentes de software e tarefas, não a pessoas. Adotar Kanban com ciclos curtos de revisão (Scrum enxuto): fila priorizada, preparação, execução, gate, publicação e concluído; bloqueados ficam visíveis com causa, responsável, evidência e próxima ação. Limitar o trabalho em andamento a um único executor pesado de síntese (WIP = 1). Preparar o próximo item e executar auditoria/publicação leves e independentes quando não disputarem o slot. Priorizar o lote corrente de dezembro; a reconciliação de novembro permanece suspensa até concluí-lo.

### Indicadores e metas iniciais

| Função | Resultado controlável e SLA inicial ajustável |
|---|---|
| Produção/fila | Master candidato verificável; ciclo ativo alvo de 40–60 min por novo master, medido sem esperas externas. |
| Gate/publicação | Decisão independente em 10–15 min quando as provas estão disponíveis; publicação somente autorizada e com readback. |
| Coordenação | Próxima ação ou classificação de bloqueio em até 30 min após detecção, sem presumir que o problema foi resolvido. |
| Otimização | Experimento isolado, resultado e ganho medidos com comparação válida; hipótese não conta como entrega. |
| RH operacional | Scorecard por marco, documentação e verificação, sem dupla contagem. |
| Reconciliação de novembro | N/A durante a pausa planejada; reativar depois da prioridade de dezembro. |

O painel registra entregas únicas por recibo e leitura remota confirmados, throughput por hora (novas entregas e reconciliações discriminadas), ciclo ativo por etapa, aprovação na primeira passagem, retrabalho, bloqueios por causa e cobertura de readback. Tokens não observados permanecem N/D. Comparar tarefas equivalentes e ajustar os SLAs após medir, sem trocar qualidade por velocidade. Acompanhar inícios, pausas e retomadas separadamente.

### Scorecard por tarefa controlável

| Nota | Critério |
|---|---|
| Verde (2) | Objetivo entregue dentro do SLA aplicável, evidência verificável e nenhuma falha material do processo. |
| Amarelo (1) | Marco parcial ou alerta/bloqueio controlável devidamente registrado ao encerrar a janela de avaliação. |
| Vermelho (0) | Falta evitável de evidência, repetição sem progresso, duplicação ou violação de gate. Incidente crítico exige pausa imediata. |
| N/A | Standby planejado, indisponibilidade externa, dependência de autorização ou retenção legítima do gate; sem penalidade. |

Durante execução ainda inacabada, registrar status e evidência disponível, sem atribuir nota antecipadamente. Dois verdes consecutivos em tarefas comparáveis dão prioridade e autonomia operacional no próximo lote, sem relaxar o gate. Um vermelho pede diagnóstico, correção do procedimento e teste; dois vermelhos consecutivos por causas controláveis justificam restrição de autonomia ou reatribuição da tarefa. Encerrar somente tarefas órfãs ou processos zumbis comprovados, preservando os resultados válidos e dependências. Não criar ranking artificial, penalizar a espera legítima ou contabilizar a mesma entrega em mais de um papel.

A aplicação inicial distingue estados: um master em execução, auditoria aguardando insumos, reconciliação suspensa por prioridade, otimização com testes e ganho de memória verificados, e RH com documentação por marco. Os trabalhos em curso não receberam pontuação de fechamento. A revisão horária usa somente deltas, evidência de resultado e exceções.

### Marco de retomada e verificação incremental

Um master retomado após interrupção completou onze de onze clipes válidos, com três reaproveitados e oito novas sínteses. A retomada até o candidato concluído ocorreu em menos de 34 minutos. Um único recorte focal com ASR Base confirmou uma flexão de gênero, evitando retrabalho desnecessário. A aprovação, publicação, leitura remota e reconciliação foram verificadas sem duplicatas; os agregados alcançaram 147 de 169 e 49 de 99, totalizando 196 de 268 entregas. A síntese do master seguinte começou em paralelo apenas à conferência leve de publicação, sem sobreposição de executores pesados. Este marco registra evidência operacional, não uma pontuação retroativa de agentes.

O master seguinte completou oito de oito clipes válidos. Três verificações focais confirmaram as referências críticas, sem nova síntese. Recibo, leitura remota e reconciliação confirmaram uma entrega adicional, sem duplicatas, elevando os agregados a 148 de 169 e 49 de 99, total de 197 de 268. A síntese subsequente começou logo após o gate, enquanto a conferência remota da publicação ainda era concluída.

Outra entrega completou dez de dez clipes válidos e aprovação integral na primeira passagem, sem nova transcrição ou síntese. A precisão numérica foi confirmada; publicação, leitura remota e reconciliação ocorreram sem duplicatas. Os agregados alcançaram 149 de 169 e 49 de 99, total de 198 de 268 entregas.

A resegmentação seguinte uniu uma frase contínua sem alterar o conteúdo, completando dez de dez clipes com dez requisições de síntese em vez das onze planejadas (9,1% menos requisições). O tempo total observado foi de 2.600,1 segundos (43 minutos e 20,1 segundos); não há contrafactual medido para afirmar redução temporal. O gate foi aprovado sem retrabalho ou nova transcrição, com entrega, recibo, leitura remota e reconciliação verificados sem duplicatas. Os agregados passaram a 150 de 169 e 49 de 99, total de 199 de 268 entregas.

O marco seguinte completou dez de dez clipes válidos em 2.867,9 segundos observados, com gate aprovado sem nova síntese ou transcrição. A entrega, o recibo, a leitura remota e a reconciliação foram verificados sem duplicatas. Os agregados alcançaram 151 de 169 e 49 de 99, total de 200 de 268 entregas. A fila corrente foi concluída salvo uma retenção anterior ainda pendente; por isso não se declara conclusão integral do lote. A síntese do lote seguinte começou com correção editorial explicitamente autorizada, preservando a fonte original.

### Integridade da organização do destino oficial

Uma auditoria detectou arquivos de uma data entregues na pasta de outra. O controle anterior confirmava apenas o identificador do destino, sem validar a correspondência entre data, nome e localização na árvore oficial. Após autorização explícita, foram criadas duas pastas diárias faltantes e movidos doze masters no próprio armazenamento, alterando exclusivamente o parent. A revisão independente verificou 21 de 21 identidades, nomes, checksums, tamanhos e parents esperados: doze corrigidos e nove preservados. As doze referências nominalmente correspondentes na planilha permaneceram consistentes. Não houve cópia, reenvio, exclusão, duplicação ou nova entrega contabilizada.

Como controle operacional de não recorrência, antes de cada publicação verificar a data do item, o nome da pasta, seu parent e a árvore canônica de ancestrais, enumerando integralmente o destino para identificar colisões, inclusive com paginação. Um identificador fornecido isoladamente ou a ausência de resultados em índices de pesquisa não são prova suficiente. Após a publicação, conferir novamente a localização oficial, identidade, integridade e ausência de duplicatas, além de reconciliar o registro. O controle foi aplicado à instrução operacional; não constitui alegação de implementação automática no código.

A primeira validação do controle após a regularização confirmou duas novas entregas únicas no destino diário correto, com verificação remota de identidade, checksum, tamanho, nome e parent, e atualização das colunas pertinentes da planilha sem alterar campos protegidos. Um master exigiu uma única correção entre treze clipes (496 segundos observados), preservando doze; o outro completou sete de sete clipes e uma verificação focal esclareceu a divergência sem nova síntese. Os agregados alcançaram 153 de 169 e 49 de 99, totalizando 202 de 268 entregas. Os doze movimentos organizacionais anteriores permanecem excluídos desse incremento.

O controle reforçado foi posteriormente implementado e validado em 14 de 14 testes. Em produção, as verificações prévia e posterior de uma nova publicação passaram, incluindo auditoria prévia independente, três arquivos únicos na listagem diária completa, identidade, checksum, tamanho, destino, recibo e reconciliação da planilha. A atividade das pastas foi comprovada por consulta explícita; quando o estado de exclusão de um arquivo não é exposto, sua presença conta conservadoramente na verificação de colisões, sem presumir um estado ausente. A prova posterior exige evidência da criação e nova listagem completa. O agregado chegou a 154 de 169 e 49 de 99, ou 203 de 268 entregas.

Um ensaio adicional de 16 passos, limitado a um trecho simples, obteve aprovação focal. Os RTFs observados foram 25,185 e 25,262 em textos distintos; não demonstram ganho de desempenho comparável. Não promover a configuração reduzida indiscriminadamente, especialmente em trechos críticos, sem o gate e medições equivalentes.

### Auditoria de duplicação e capacidade de armazenamento

Uma publicação aprovada foi bloqueada por quota de armazenamento, sem criação parcial; não foi contabilizada como entrega. A auditoria somente leitura, por listagens paginadas dos ramos de boletins, inventariou 4.535 IDs únicos, correspondentes a aproximadamente 9,57 GB. A comparação de nome, tamanho e SHA-256 confirmou 745 grupos binariamente idênticos, com 765 cópias excedentes somando 1.451.403.898 bytes (1,35 GiB): 659 no nível mensal (1.247.217.867 bytes), 20 no nível diário, 60 em mailing e 26 em enviados. Outros 186 grupos de nome igual e tamanho distinto foram mantidos para revisão, sem presumir equivalência nem escolher versões automaticamente. Não foram encontrados arquivos de tamanho zero ou não áudio nesse inventário.

Entre 659 pares mensal/diário, 554 cópias mensais foram criadas depois e 105 diárias depois; 476 pares tinham a mesma data de modificação. A concentração dos horários de criação em ondas é compatível com cópia/migração que preservou originais ou dupla localização. A documentação de armazenamento e conferência já distingue cópia/espelho de sincronização, mas não comprova a autoria ou execução de um script específico. Não é possível atribuir definitivamente a causa a uma rotina concreta com esses dados. Nenhum MP3 canônico correspondente às quinze pendências de dezembro foi localizado nos ramos auditados; essa verificação não substitui gate editorial, reaproveitamento local ou confirmação de outras fontes autorizadas.

Antes de propor limpeza, preservar o master diário canônico e confirmar identidade, integridade, vínculo, propriedade e referências operacionais: igualdade binária não garante que um link não seja utilizado. A economia acima é bruta, não uma medição da quota recuperada. Não houve exclusão, movimentação ou liberação de espaço nesta auditoria. Um controle ampliado de colisões está em pesquisa e não é considerado implantado.

### Regularização autorizada e retomada das publicações

A comparação posterior com o inventário histórico encontrou os mesmos 659 IDs mensais, nomes, tamanhos e checksums MD5 concordantes com os pares diários; a auditoria atual confirmou também SHA-256. Todos os 659 candidatos já constavam de uma lista anterior de remoção, sendo 647 com o mesmo par preservado e 12 com par diferente. A lista antiga não contém comprovação de execução ou readback. A permanência dos mesmos IDs indica que o plano anterior não foi integralmente concluído, em vez de comprovar recriação posterior; não atribuir a falha a uma rotina ou autoria específica. Dos grupos de versões distintas, 162 já figuravam no inventário histórico; cobertura diferente não é evidência de criação nova.

Com autorização explícita e circunscrita, foram removidas definitivamente somente as 659 cópias mensais binariamente idênticas, totalizando 1.247.217.867 bytes brutos. Os 659 pares foram verificados por ausência na listagem mensal e integridade do master diário correspondente (658 IDs diários distintos); 654 remoções têm recibo individual conhecido e as cinco restantes foram comprovadas por duas listagens completas estáveis após uma pausa, sem inventar recibos. A listagem final dos quatro pais coincidiu exatamente com o conjunto esperado: 56 arquivos mensais divergentes preservados, 76 subpastas diárias intactas, nenhum ID autorizado remanescente ou diferença adicional. A autorização não incluiu os outros grupos de cópias, mailing/enviados ou versões distintas; eles não foram removidos. O catálogo de conflitos continua retido para comparação editorial e técnica com a fonte antes de qualquer decisão específica, preservando versões distintas.

O bloqueio de armazenamento foi superado operacionalmente: duas novas publicações, intercaladas com pausas seguras da limpeza, concluíram o gate, readback do destino, recibo e reconciliação da planilha. O agregado atingiu 156 de 169 e 49 de 99, totalizando 205 de 268 entregas. A recuperação de quota em bytes não foi medida diretamente e os 659 arquivos removidos não são entregas novas. Manter escritor único nas operações remotas, lotes disjuntos, manifesto de escopo e verificação prévia/posterior, com pausa em fronteira confirmada; após regressão do serviço ou autorização alterada, não contornar a revisão e só repetir uma vez quando o escopo atual continuar explicitamente autorizado.

### Inventário ampliado e organização sem exclusão

A etapa seguinte autorizou somente movimentações de organização, sem exclusões. A auditoria somente leitura dos ramos externos aos boletins percorreu 223 pastas, sem falhas de paginação, e inventariou 1.921 IDs de arquivos únicos, com 8.555.560.918 bytes de tamanho exposto e 13 itens sem tamanho informado. A cobertura compreende a árvore acessível da conta de produção; não comprova arquivos sem parent, inacessíveis ou de outras contas. Foram observados quatro arquivos de tamanho zero, 36 pastas vazias, arquivos de teste/atalho e formatos de projetos que podem ter função operacional. Nenhum foi automaticamente classificado como lixo. Das 60 divergências nominais entre mês de pasta e data no nome, 59 estavam em arquivo morto, cuja proveniência foi preservada; a única divergência fora dele apresentava contexto conflitante de envio/edição, ficando retida. A leitura limitada dos cabeçalhos de sete documentos legados na raiz não demonstrou um destino histórico semanticamente inequívoco.

Em 67 grupos de mesmo nome e tamanho, 66 foram comprovados idênticos por SHA-256, equivalentes a 66 cópias excedentes somando 219.931.898 bytes brutos, sem ação destrutiva. A distribuição funcional foi: 44 grupos em pais distintos de arquivo morto/quarentena (181.323.058 bytes), quatro grupos na mesma pasta de arquivo morto (14.351.639 bytes), oito grupos de roteiros na mesma pasta (35.890 bytes) e dez grupos institucionais em pais distintos vinculados a materiais de produção (24.221.311 bytes). Um grupo de tamanho igual e SHA distinto foi retido como versões diferentes. Os doze grupos de mesmo pai são prioritários para eventual triagem futura, mas igualdade binária não demonstra ausência de referência operacional; nenhum foi comprovado isolado ou sem função. Cópias de trabalho, materiais de publicação e acervos arquivados não devem ser tratados como descartáveis.

O complemento de boletins verificou 237 pais de áudio e 247 pais de roteiros, com zero itens não áudio nos destinos de áudio e zero áudio nos destinos de roteiros. As 224 pastas diárias de áudio e 234 de roteiros estavam no mês correto. Cinco textos soltos no nível mensal têm equivalentes binários no destino diário, com equivalência de acesso verificada, mas não havia destino seguro de duplicatas nesta etapa. Resultado consolidado: zero movimentações, zero exclusões, nenhuma pasta criada. O controle exige destino existente semanticamente correto, identidade e vínculo conferidos, permissões compatíveis e ausência de colisão; na dúvida, registrar e preservar, em vez de deslocar arquivos para um contêiner genérico.

### Organização reversível de duplicatas com escopo específico

Após definição de destino de triagem e autorização específica, cinco textos mensais binariamente idênticos aos correspondentes diários foram movidos in-place, com identidade, conteúdo, origem/destino e 12 de 12 permissões conferidos; os originais diários permanecem intactos. Não houve cópia, exclusão ou entrega nova decorrente dessa movimentação.

Em outra etapa expressamente autorizada, oito pares de texto de mesmo pai, nome, tamanho, SHA-256, propriedade e permissões passaram por preflight atualizado de 16 de 16 IDs. Foram consultados campos de referência das três planilhas pertinentes e oito arquivos de metadados históricos, sem encontrar referência aos IDs dos pares; isso não garante inexistência de links externos. Como o conteúdo era idêntico, preservou-se o ID de criação mais antiga para reduzir risco de ruptura. Oito cópias, somando 35.890 bytes, foram enviadas exclusivamente à lixeira recuperável. Os oito recibos da operação oficial tiveram sucesso; as listagens ativas completas confirmaram as oito ausências, e os oito IDs enviados à lixeira continuaram acessíveis por metadados íntegros, enquanto os oito preservados permaneceram ativos e íntegros, com permissões equivalentes. O conector não expôs explicitamente o campo de estado de lixeira e a busca filtrada não retornou os textos; não se presume um campo ausente nem se declara exclusão definitiva ou liberação de quota.

Quatro pares de áudio de mesmo pai em arquivo morto ficaram retidos porque os dois IDs de cada par têm referências comprovadas em registro histórico. Outros grupos de publicação, envio, mailing, arquivo morto ou materiais de produção, além de versões divergentes, permaneceram intocados sem comprovação de dispensabilidade. Resultado: cinco movimentos e oito operações reversíveis de lixeira, nenhuma exclusão definitiva nesta etapa, nenhuma nova entrega contabilizada.

A triagem posterior de vinte cópias diárias binariamente idênticas concluiu três operações oficiais de lixeira recuperável com readback, preservando dois masters canônicos distintos e íntegros. Dezessete candidatas permaneceram intocadas: uma operação retornou insucesso sem causa conclusiva e a revisão de outra identificou conflito sobre o ID histórico a preservar. O lote foi interrompido, sem insistência ou mudança adicional. Dez pares institucionais situados em pais distintos foram mantidos por corresponderem a contextos funcionais de biblioteca, campanha, arquivo ou produção; os quatro pares de áudio com referências em ambos os IDs continuam retidos. O balanço da organização é de cinco movimentos e onze operações reversíveis de lixeira, sem exclusão definitiva nesta etapa e sem incremento de entregas de produção.

A comparação complementar dos dezessete candidatos remanescentes priorizou a identidade do master efetivamente preservado e confirmado no readback da regularização anterior, sem assumir que a data de criação comprova originalidade ou que uma lista histórica de remoção comprova execução. Seis candidatos nunca tentados concordaram com o keeper histórico e com a prova factual; os seis foram encaminhados à lixeira recuperável, com preservação do master verificada. Onze candidatos de referência conflitante permaneceram retidos, sem reintento. O balanço dos vinte diários passou a nove operações de lixeira e onze retenções; no conjunto desta etapa, cinco movimentos e dezessete operações reversíveis de lixeira, sem exclusão definitiva ou incremento de entregas. Não presumir equivalência de função ou dispensabilidade quando o vínculo histórico divergir.

### Continuidade da produção e medição incremental

Mais três masters concluíram publicação e reconciliação verificadas. Dois passaram sem regravação; o terceiro exigiu um reparo focal, reaproveitando nove de dez tomadas e gerando apenas uma nova. O agregado alcançou 159 de 169 e 49 de 99, totalizando 208 de 268 entregas. A verificação real de pré-produção para quatro masters consecutivos não encontrou equivalente nos destinos consultados; os cinco itens subsequentes foram incluídos na antevisão da fila, sem contabilizar preparação como entrega. Permanecem obrigatórios o controle de identidade e proveniência, gate editorial e readback após a operação remota.

O resumo incremental passou a reconhecer o estado de publicação verificada e reconciliada, vinculando a evidência local e as dependências do cache sem flexibilizar o gate. A validação obteve dez de dez testes aprovados. Em execução real, a contagem de recibos únicos avançou de 83 para 84: delta de um salvo, seguido de reconsulta com delta zero e zero releituras. O texto do prompt recorrente foi reduzido de 54.165 para 18.921 caracteres, aproximadamente 65% de redução de caracteres; isso não constitui medição de tokens ou custo real, que permanecem não disponíveis.

### Encerramento da fila diária e foco nas retenções

O fechamento de uma fila diária confirmou 13 de 13 masters únicos; o último incremento verificado elevou o agregado de 212 para 213 de 268 entregas (164 de 169 e 49 de 99), restando cinco retenções no mês prioritário. Dois dos últimos masters foram aprovados sem regravação. O último reparo focal reaproveitou nove de dez tomadas e refez somente uma em 32 passos, com equivalência semântica da verbalização conferida no roteiro. A versão corrigida passou pelo gate técnico, ASR, readback remoto e reconciliação da planilha: dez de dez tomadas com integridade confirmada, −15,98 LUFS, −1,94 dBTP e zero erro de decodificação. Uma segmentação preventiva no master anterior também foi aprovada; não há contrafactual que demonstre causalidade ou ganho temporal. O último parser anterior à entrega confirmara 88 recibos; a atualização subsequente não foi medida, portanto não se afirma nova contagem de recibos. O ritmo observado de aproximadamente uma entrega por hora permanece abaixo da meta, exigindo foco nas retenções comprovadas e reaproveitamento seletivo, sem relaxar os gates.

### Recuperação incremental de masters retidos

Foram recuperadas 39 de 39 tomadas originais de quatro masters retidos a partir do acervo de síntese preservado em armazenamento saudável. Um master reutilizou oito de oito tomadas, com edição de 0,46 s observada e nenhuma nova síntese; outro reutilizou oito de dez, refez duas tomadas em 32 passos e passou por escuta humana específica; um terceiro reutilizou nove de onze, refez duas em 32 passos e obteve aprovação automática. Os três concluíram publicação, readback oficial e reconciliação, elevando o agregado para 216 de 268 (167 de 169 e 49 de 99). O quarto master reutilizou nove de dez tomadas e refez uma em 32 passos, mas permanece retido para escuta humana, assim como o outro item pendente do mês prioritário. Foram cinco novas tomadas e quatro masters reconstruídos, contabilizando somente as três entregas confirmadas. A recuperação seletiva preservou o armazenamento de origem sob alerta, que apresentou nove novos eventos de retentativa de disco; não foi necessário acessá-lo para esta recuperação. Os tempos observados não constituem comparação causal de desempenho.

O resumo incremental foi corrigido para aceitar a aprovação humana somente mediante registro autenticado, com identidade, correspondência exata de integridade e confirmação explícita. Retenções, gates focais, recortes, prova de readback e reconciliação passaram a integrar as dependências do cache; casos falsos foram rejeitados. A validação restrita ao armazenamento local de metadados obteve 12 de 12 testes aprovados e delta real de 90 para 92 recibos únicos. Após salvamento com backup, a reconsulta retornou delta zero e zero releituras. A aprovação humana não dispensa as demais provas de publicação.

### Retomada seletiva e reconciliação sem reenvio

Quatro transcrições convergentes esclareceram um falso negativo em um master retido, permitindo aprovação sem nova síntese. Em paralelo, a triagem de dez masters existentes pré-validados recuperou cinco com integridade binária exata; quatro recortes focais consumiram 103 segundos numa configuração de ASR local leve de uma thread. Uma baixa foi reconciliada sem upload duplicado; as demais retenções permaneceram justificadas. As duas entregas comprovadas elevaram o total para 218 de 268 (168 de 169 e 50 de 99); o reparo ainda em curso não conta como entrega. A efetividade é aferida por resultados verificáveis por função: produção e gate sem retrabalho desnecessário, reconciliação sem reenvio, otimização validada e documentação por marco. Bloqueios e itens inconclusos não recebem crédito de entrega.

O parser local foi ampliado com esquema estrito de reconciliação sem reenvio, gate estruturado e dependências das provas. Obteve 15 de 15 testes aprovados e delta real de 92 para 94 recibos únicos. O salvamento com backup exigiu o delta esperado; a reconsulta comprovou delta zero e zero releituras. Nenhum alívio do controle de publicação foi aplicado.

### Fechamento integral do mês prioritário

O último master retido foi recuperado com onze tomadas reutilizadas e somente uma nova. Duas verificações integrais e uma verificação focal da junção esclareceram a divergência, permitindo aprovação sem nova intervenção humana e conclusão por readback remoto e reconciliação. Com isso, o mês prioritário atingiu 169 de 169 entregas verificadas, ou 100%. No mês em reconciliação, três baixas na janela foram confirmadas sem nova síntese ou upload, reaproveitando masters existentes; a triagem acumulou quinze pré-validações e quinze recortes focais em dois grupos, mantendo o guard e as retenções justificadas. O total chegou a 221 de 268 (82,46%), incluindo 52 de 99 no mês restante. A comparação horária passou de zero para cinco entregas verificadas: duas do fluxo de produção e gate e três da reconciliação independente. Preparação, recortes, retenções ou controles intermediários não são entregas adicionais; a comparação não implica aumento causal de velocidade de síntese.

A janela subsequente confirmou cinco novas reconciliações de masters existentes sem upload ou síntese, elevando o total de 221 para 226 de 268 (84,3%): 169 de 169 no mês concluído e 57 de 99 no mês em revisão, com 42 pendências. A triagem acumulou 25 masters pré-validados; retenções justificadas continuam fora da contagem de entregas, sem retrabalho automático. O resultado manteve cinco entregas verificadas na janela, desta vez todas atribuídas à reconciliação. O parser restrito a metadados locais obteve 17 de 17 testes aprovados e avançou de 94 para 99 e depois 102 recibos únicos, com suplemento temporal fixado à prova, backups e reconsultas de delta zero e zero releituras. Recibos e entregas devem permanecer reconciliados segundo seus respectivos universos, sem dupla contagem.

O avanço subsequente alcançou 236 de 268 entregas verificadas (88,1%), com o mês concluído em 169 de 169 e o outro em 67 de 99, restando 32. Desde a referência inicial de 221, foram quinze reconciliações de masters existentes, todas sem upload ou nova síntese, contra cinco na janela anterior; trata-se de um balanço intermediário, não do fechamento da janela horária. A comparação focal da mesma tomada e do conteúdo PCM refutou falsos apontamentos das transcrições e confirmou os fatos necessários. A atribuição de locução anteriormente em branco somente foi preenchida mediante prova temporal estritamente vinculada. O parser obteve 19 de 19 testes aprovados e avançou de 102 para 105, 108 e 112 recibos únicos, com backups e reconsulta de delta zero e zero releituras. O guard serial foi mantido. O prompt recorrente passou de 59.040 para 17.571 caracteres; essa redução textual não mede tokens nem custo real.

No fechamento da janela, foram confirmadas vinte reconciliações sem nova síntese ou upload, ante cinco na janela anterior. O total alcançou 241 de 268 (89,9%), com 169 de 169 no mês concluído e 72 de 99 no outro, restando 27 pendências: três defeitos comprovados, cinco questões de fonte ou identidade e dezenove ambiguidades. Dois testes acústicos exploratórios corroboraram análises em conjunto com gates independentes; não constituem identificação biométrica, transcrição exata ou aprovação isolada. O parser manteve 19 de 19 testes aprovados, com a evolução de 112 para 114 e 115 recibos únicos. Um reparo localizado de cabeça foi preparado em separado, preservando as referências originais e o corpo já aprovado; não foi contado como entrega enquanto não houver aprovação e readback. A aceleração observada decorreu da reconciliação de estoque existente, não de um ganho demonstrado na velocidade de síntese.

### Reparo localizado com preservação da identidade remota

Um defeito comprovado foi corrigido com uma única tomada de 9,55 segundos, cuja síntese levou 283,22 segundos. O PCM fora da região editada permaneceu exatamente igual antes da recodificação; depois dela, 297 janelas apresentaram correlação normalizada mínima de 0,998776 e variação RMS de até 0,275 dB. O master obteve −16,42 LUFS e −2,54 dBTP, passando pelo gate integral. A publicação substituiu o conteúdo in-place, preservando identidade, nome, parent, permissões e revisão anterior, sem criar novo arquivo. O readback e a reconciliação elevaram o total para 242 de 268 (169 de 169 e 73 de 99), restando 26 pendências. O parser de esquema estrito obteve 25 testes aprovados, com delta de 117 para 118 recibos únicos, salvamento e reconsulta de delta zero e zero releituras. Outro defeito comprovado iniciou reparo serial planejado com 16 tomadas, fonte conferida e assinatura reutilizada; ainda não é uma entrega. Recuperação de fontes e confirmação de fatos por si sós também não incrementam a produção.

Na janela seguinte, a reconstrução de um master concluiu 16 de 16 tomadas; a normalização ajustou a sonoridade de −13,74 para −16,52 LUFS, com pico verdadeiro de −4,83 dBTP e sem chamada adicional de síntese. Após gate independente, uma única atualização in-place preservou a identidade remota, sem criação de outro arquivo, e o readback e a reconciliação confirmaram a entrega. Um segundo resultado validou o áudio preexistente e corrigiu a identidade do registro correspondente, sem upload, também com readback. O agregado avançou de 242 para 244 de 268 (169 de 169 e 75 de 99), restando 24. Os papéis de preparação, fila, gate e reconciliação cumpriram os objetivos verificáveis de suas atribuições, com guard mantido; os testes de otimização ainda em curso não foram contabilizados como entregas. A documentação deste marco completa a evidência da função de acompanhamento, sem duplicar crédito pelos dois resultados.

A validação técnica posterior confirmou a disponibilidade do modelo oficial de ASR de porte médio após reconexão. Cinco recortes foram processados em 85,84 segundos com uma thread de CPU: os quatro controles críticos passaram, enquanto o alvo ainda ambíguo permaneceu retido. Não houve nova entrega decorrente desse teste. O parser de metadados obteve 30 de 30 testes aprovados, reconheceu dois recibos já comprovados (118 para 120) e retornou, na reconsulta, delta zero, zero releituras e zero erros. Exceções exigem prova estritamente vinculada e falham de modo fechado na sua ausência.

A reconstrução seguinte gerou dezesseis tomadas iniciais; a comparação dos modelos de ASR pequeno e médio indicou um reparo pontual, preservando quinze tomadas e gerando somente uma substituição. A consistência aritmética dos fatos foi conferida explicitamente. O master final obteve −16,53 LUFS e −4,23 dBTP; o gate independente, uma única atualização in-place sem criação de novo arquivo, o readback, a preservação das doze permissões e a reconciliação confirmaram a entrega. O agregado alcançou 245 de 268 (169 de 169 e 76 de 99), com 23 pendências: um defeito comprovado, três questões de fonte ou identidade e dezenove ambiguidades. A preparação, a fila e o gate concluíram seus objetivos verificáveis. O lote de oito recortes com o modelo médio foi concluído integralmente, mas duas verificações parciais não obtiveram aprovação integral; não foram contabilizadas como entrega. A otimização continua condicionada a evidência verificável.

### Retenção técnica após reconstrução e validação independente

A reconstrução remanescente executou dezenove tomadas iniciais e um reparo focal, reutilizando uma tomada original e a assinatura; dezenove tomadas foram preservadas após a correção. O corpo determinístico permaneceu binariamente idêntico em aproximadamente 9,7 milhões de quadros estéreo antes da recodificação, com correlação normalizada mínima de 0,998274 no áudio decodificado. A verificação confirmou datas legais e localização, mas um nome próprio permaneceu inconclusivo, com baixa confiança. Mesmo com o resultado técnico, o candidato permaneceu retido e não foi publicado. Em outra pendência, a ASR integral com o modelo médio esclareceu parte das referências temporais e de identidade, sem comprovar a data final; as fontes históricas não estavam disponíveis. Alternativas de ASR independente foram descartadas quando não atendiam às exigências de segurança, dependências, licença ou integridade.

O parser obteve 32 de 32 testes aprovados, manteve 121 recibos únicos e retornou delta zero. O agregado de produção permaneceu inalterado em 245 de 268, com 23 pendências: um defeito comprovado com candidato tecnicamente reconstruído, três questões de fonte ou identidade e dezenove ambiguidades. Nenhuma validação parcial foi contabilizada como nova entrega.

### Redirecionamento para outros programas

Por nova prioridade operacional, o foco deixa de ser exclusivamente a fila de boletins e passa a incluir os demais programas, com contadores separados. A auditoria do acervo oficial de um programa semanal encontrou 50 de 50 masters nas datas esperadas até o recesso, incluindo quatro de quatro em novembro e três de três em dezembro. As sete últimas gravações tiveram tamanho positivo, checksum disponível e parent correto confirmados. Não foi localizada planilha de aprovação editorial corrente específica desse programa; a presença do master não comprova por si só aprovação final.

No programa diário subsequente, a triagem inicial de novembro e dezembro confrontou 32 datas esperadas com 23 arquivos existentes, incluindo um par de conteúdo potencialmente duplicado a revisar, e nove datas sem master localizado. A planilha histórica contém registros somente até o período anterior à nova fila; não se extrapola status para as datas faltantes. Para regularização, primeiro vincular data, identidade do programa, fonte e destino, registrar o estado de roteiro separadamente do áudio e preservar as lacunas quando a prova não está disponível. Qualquer atualização exige manifesto das linhas, backup dos campos e readback, sem preencher aprovação por mera existência de arquivo. Métricas de acervo, gate, reconciliação e entrega estão separadas por programa. Esta auditoria foi somente leitura e não representa nova produção.

### Fila reorganizada por evidência e custo de conclusão

O controle do programa diário foi estabelecido em 32 linhas novas, com 193 registros anteriores preservados integralmente. Foram registrados 31 links de fonte, dez leituras de roteiro confirmadas e uma fonte inacessível; nenhuma aprovação de áudio foi presumida. A escolha expressa de reorganizar a fila definiu a prioridade: primeiro os 21 masters nominais preexistentes, começando pelos quatro do mês mais recente com prova e reconciliação potencialmente mais rápidas, depois os demais. Dois masters com conflito de identidade permanecem em verificação condicionada, incluindo um candidato acima do limite padrão de duração e sem prova completa de créditos. A presença de arquivo não equivale a entrega.

Entre as nove edições sem master, a execução já iniciada foi preservada, duas elegíveis aguardam o próximo slot serial, cinco dependem de locução específica e uma apresenta conflito de atribuição. O Kanban mantém WIP de um executor pesado e um escritor remoto, com preparação e gate independentes em lotes disjuntos. Priorizar reaproveitamento e reconciliação quando comprovados, sem refazer masters nominais nem interromper uma execução válida. A regra vigente de duração do master é de 300 segundos, com exceção somente mediante orientação humana explícita; o teto técnico de exceção não autoriza publicar conteúdo excedente. O scorecard avalia objetivos verificáveis por função: gate e entrega com prova, avanço parcial ou alerta, falha controlável e espera legítima não penalizada. Nenhuma atualização de aprovação é feita sem recibo exato e readback, nem se atribui crédito duplicado aos agentes.

As duas primeiras reconciliações verificadas do programa diário reutilizaram masters existentes, sem upload ou síntese. Para ambos, a fonte atual autenticada correspondeu exatamente ao original local após normalização, a aprovação histórica foi comprovada e o readback remoto confirmou a identidade e a integridade. Uma única atualização alterou somente quatro células de status; o readback preservou todos os demais dados, links e estilos. O painel passou a duas de 32 reconciliações verificadas, enquanto o inventário de 23 arquivos em 32 datas permaneceu inalterado. Dois outros masters recentes continuam retidos por falta de comprovação suficiente. A produção já em curso alcançou 17 de 29 tomadas, sem contar candidato como entrega.

A orientação posterior do usuário esclareceu que cinco minutos são referência editorial, não impedimento absoluto; o limite técnico de exceção permanece em 900 segundos, com conteúdo integral e sem cortes artificiais. Um master novo de 4min37s foi aprovado após preservar 24 tomadas e corrigir cinco de modo localizado. A publicação única e o readback no destino oficial foram confirmados. A atualização do registro ficou bloqueada por limitação temporária do serviço de planilhas; contabiliza-se o master publicado, mas não uma reconciliação integral. O inventário alcançou 24 de 32 arquivos, com oito ausentes, enquanto o painel mantém duas reconciliações e uma publicação aprovada pendente de atualização.

A referência de uma fonte anteriormente considerada inacessível foi corrigida após identificar divergência no identificador consultado; o roteiro oficial integral foi autenticado. Somente duas células de fonte foram ajustadas, preservando todo o restante e sem marcar aprovação de áudio. O master com conflito estrutural entre edições permanece retido até prova completa. Em caso de limitação do serviço, preservar recibo de publicação, evitar reenvio ou repetição cega, e reconciliar apenas a linha autorizada após novo preflight, verificando identidade, campos protegidos e readback.

Após o restabelecimento do serviço de planilhas, a publicação pendente foi integralmente reconciliada. O gate anterior e o recibo de publicação foram vinculados à verificação nova do master, fonte e listagem completa do destino; a identidade, integridade e permissões permaneceram iguais. Uma única célula de aprovação foi atualizada, com backup prévio e readback que confirmou exatamente essa alteração, preservando todos os demais campos, links e estilos. O painel alcançou três de 32 verificações concluídas; os 24 masters presentes permaneceram inalterados, sem novo upload ou síntese.

O master seguinte foi publicado e aprovado integralmente, com duração de aproximadamente 305 segundos dentro da orientação de referência e exceção autorizada. A verificação independente vinculou gate, recibo, fonte e master atuais, incluindo integridade, identidade, destino único e permissões. A reconciliação atualizou somente uma célula de aprovação, com backup e readback que confirmaram todos os demais campos, links e estilos intactos, sem novo upload ou síntese nessa etapa. O painel alcançou quatro de 32 verificações completas, com 25 masters existentes e sete datas ainda sem master.

Outro master novo de aproximadamente 291 segundos foi aprovado e publicado no destino oficial, com gate, recibo, fonte atual e integridade remota confirmados. A reconciliação independente preservou as permissões e a unicidade do destino, fazendo backup e atualização de uma única célula de aprovação; o readback completo comprovou todos os demais registros intactos. O painel alcançou cinco de 32 verificações completas, com 26 masters existentes e seis datas ainda sem master. A aprovação da planilha não exigiu novo upload ou síntese.
