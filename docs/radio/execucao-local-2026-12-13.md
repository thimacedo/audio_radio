# Execução local e inventário de 13/12/2026

## Execução no Windows

O encerramento de uma janela de console interrompeu a transcrição com window-CLOSE e a etapa de volume com código 3221225786. Usar pythonw.exe com saída e erros redirecionados para arquivo. Aplicar subprocess.CREATE_NO_WINDOW também a FFmpeg e FFprobe. Retomar apenas os itens sem resultado válido. A transcrição em blocos permite separar o trabalho por arquivo.

O VoiceStudio 0.5.8 apresentou erro de inicialização em torch.Tensor. A importação de torch antes das rotas recuperou o estado ok em /health. Testar também a síntese, pois a primeira chamada falhou na resolução de usuário do cache do Torch. O estado do serviço não comprova a existência de um WAV.

## Conferência online

A comparação dos nomes e tamanhos com o espelho local retornou 233 correspondências.

| Pasta oficial | MP3 |
| --- | ---: |
| [Boletins de novembro](https://drive.google.com/drive/folders/1M_oJq9j5N8AtMbqce0aKgkC2K5KaW38m) | 208 |
| [NJUD de novembro](https://drive.google.com/drive/folders/1iD60xA9nShyiaZhlemrx1x9tX_9418S6) | 19 |
| [Giro de novembro](https://drive.google.com/drive/folders/12yqunOkvgxNDCoGLuDB2nJ_zZzWfY6yW) | 4 |
| [NJUD de dezembro](https://drive.google.com/drive/folders/1Mnyc7ZhfBdVqLVqL2TO10bTZVJ-3Q2Ro) | 1 |
| [Giro de dezembro](https://drive.google.com/drive/folders/1YmZMJiFHCMHTHSTCCPziXg0_keXl166R) | 1 |

Os 208 pares de data e número dos boletins de novembro correspondem aos 208 roteiros encontrados. Em dezembro foram recuperados 94 textos, com 13 em cada dia 01, 02, 03, 04, 08, 09 e 10 e três em 11/12. O B9 de 10/12 traz 10/11 no cabeçalho. Conferir antes da liberação. Faltam MP3 dos NJUD 2009 a 2011 na pasta de dezembro. A conferência de arquivos não avalia conteúdo nem substitui escuta.
