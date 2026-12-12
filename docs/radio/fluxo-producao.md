# Fluxo de produção e edição

## Visão geral
Solicitação → recebimento → inventário → cópia de segurança → triagem → montagem → limpeza e mixagem → revisão editorial → revisão técnica → masterização → exportação → aprovação → publicação → arquivamento.

## 1. Abertura da demanda
Registrar: programa, episódio, data prevista, duração-alvo, produtor, editor, solicitante, plataforma de destino, prazo, fontes esperadas e restrições editoriais. Atribuir identificador único.

## 2. Ingestão
Receber os arquivos sem renomear nem modificar os originais. Anotar origem, duração, canais, codec, taxa de amostragem, problemas de captura e autorização de uso. Conferir se o material está completo. Gerar cópia de trabalho e cópia de segurança independente. Quando disponível, calcular SHA-256 para verificar integridade.

## 3. Triagem e decupagem
Escutar integralmente o material bruto ou realizar uma primeira passagem com marcações. Registrar timecodes de abertura, assuntos, entrevistas, pausas, erros, repetições, ruídos, trechos sensíveis e encerramento. Transcrições automáticas são auxiliares e exigem conferência, sobretudo em nomes próprios, números e citações.

## 4. Montagem editorial
Criar projeto com configuração de áudio definida. Organizar faixas de voz, vinhetas, trilhas e efeitos separadamente. Ordenar blocos conforme pauta aprovada. Cortar erros e hesitações sem alterar sentido, contexto, atribuição de falas ou intenção do entrevistado. Conferir transições, perguntas e respostas para evitar saltos lógicos.

## 5. Tratamento e mixagem
Inspecionar clipping, ruído constante, estalos, sibilância, diferenças de volume, problemas de fase e canais. Aplicar correções com moderação, preservando inteligibilidade e timbre. Usar fades curtos nos pontos de edição e verificar os limites dos blocos. Trilha nunca deve encobrir fala.

## 6. Revisão editorial
Checar identificação dos participantes, nomes, cargos, datas, afirmações, contexto, autorizações e aderência à pauta. Marcar dúvidas para decisão humana. Não publicar trechos com conteúdo potencialmente difamatório ou dados pessoais não autorizados sem revisão responsável.

## 7. Revisão técnica
Ouvir abertura, transições, todos os cortes críticos e encerramento; preferencialmente fazer escuta completa da versão final. Conferir duração, mono/estéreo, picos, loudness, início/fim, silêncio acidental e compatibilidade com a plataforma de destino.

## 8. Exportação e aprovação
Exportar arquivo de referência e arquivo final conforme especificação confirmada do canal. Não presumir valores de LUFS, true peak, bitrate ou formato: esses parâmetros dependem do destino e devem ser aprovados no cadastro de perfis técnicos. Registrar revisão, aprovador, data e hash do master.

## 9. Publicação e arquivo
Publicar somente versão aprovada. Conferir título, descrição, créditos, episódio e arquivo publicado. Preservar projeto, fontes, master, metadados e registro de aprovação. Não excluir fontes por conveniência antes de cumprir a política de retenção.

## Critérios de passagem
Uma etapa só é considerada concluída com evidência verificável: arquivos conferidos, revisão registrada ou aprovação identificável. Em caso de falha, retornar à etapa responsável e criar nova revisão, sem sobrescrever a versão aprovada.
