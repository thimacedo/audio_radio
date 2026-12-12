# Procedimento completo de gravação complementar e regravação

## 0. Disparadores
Texto ausente, erro factual, nome pronunciado incorretamente, problema de captação, frase truncada, mudança de pauta, duração incompatível ou transição sem contexto.

## 1. Abrir ocorrência
Criar ID de pendência e registrar programa, episódio, revisão, arquivo original, timecode de entrada/saída, diagnóstico, impacto, responsável, prazo e quem autoriza a correção. **Preservar o bruto.**

## 2. Escolher o tipo de correção
- **Técnica sem mudança de sentido:** reparar clique, ruído ou volume e documentar.
- **Regravação literal:** mesmo texto, nova captação com voz original.
- **Regravação textual:** roteiro corrigido e aprovado antes da sessão.
- **Nova passagem editorial:** substituir ligação entre blocos com identificação adequada.
- **Entrevista/depoimento:** solicitar novo registro ao participante, nunca fabricar ou alterar sua declaração.

## 3. Preparar roteiro de pickup
Entregar trecho anterior, frase a regravar, trecho seguinte, pronúncias, pausas, duração aproximada, intenção de leitura e observação sobre nomes/números. A versão do roteiro precisa estar congelada antes de gravar. Marcar diferenças entre texto anterior e novo.

## 4. Preparar sessão
Confirmar autorização e disponibilidade da voz. Preferir microfone, sala, distância, direção de captação, ganho, sample rate, canais e processamento equivalentes à gravação original. Evitar clipping; fazer teste de nível e ruído. Não alterar a cadeia de áudio sem registrar. Desativar efeitos irreversíveis quando possível.

## 5. Captar
Registrar identificação falada ou metadado de sessão, sem inserir claquete no master. Gravar no mínimo duas leituras utilizáveis quando viável: uma fiel ao ritmo anterior e outra com margem de interpretação. Captar segundos de silêncio ambiente para facilitar continuidade, sem usar isso para ocultar manipulação editorial. Anotar takes e problemas.

## 6. Conferir antes de liberar a voz
Ouvir integralmente cada take selecionável; conferir texto, pronúncia, dicção, respiração, estalos, ruído, clipping e duração. Se erro persistir, regravar antes de encerrar a sessão. Nomear arquivos por ID/take e guardar brutos.

## 7. Integrar à edição
Duplicar a timeline/projeto ou salvar nova revisão. Inserir take em faixa identificada, alinhar respirações e ritmo, aplicar crossfades discretos, ajustar tonalidade/equalização/ambiente com moderação. Não mascarar diferenças que comprometam transparência editorial. Comparar trecho anterior e posterior em contexto, não apenas isolado.

## 8. Validar
Fazer revisão A/B, escuta com fones e alto-falantes, conferência do roteiro aprovado, duração, loudness e continuidade. Revisor editorial aprova qualquer mudança de conteúdo; técnico aprova captação e integração. Se reprovar, registrar motivo e abrir novo take.

## 9. Exportar e publicar
Gerar nova revisão e master somente após aprovações. Registrar hash, roteiro aprovado, take usado, versão substituída, data, responsáveis e publicação corrigida. Se a edição já estava no ar, avaliar necessidade de nota de correção e atualizar links/metadados.

## 10. Encerrar
Arquivar todos os takes, roteiro, registro de aprovação e master. Marcar pendência como resolvida apenas após escuta da versão publicada.

## Critérios de bloqueio
Sem autorização; texto não aprovado; participante não consentiu; alteração de sentido; impossibilidade de conferir nomes/dados; arquivo sem integridade; master sem revisão. Em qualquer caso, manter status `BLOQUEADO`.

## Formulário de pickup
```text
ID:
Programa / episódio:
Revisão atual:
Timecode IN/OUT:
Motivo:
Tipo de correção:
Voz titular:
Voz reserva autorizada:
Texto anterior:
Texto aprovado para regravação:
Contexto anterior/posterior:
Pronúncias:
Intenção e duração:
Setup de gravação:
Takes produzidos:
Take escolhido:
Responsável editorial / aprovação:
Responsável técnico / aprovação:
Novo master / SHA-256:
Publicação conferida:
```
