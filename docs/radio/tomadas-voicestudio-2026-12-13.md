# Retomada no VoiceStudio em 13/12/2026

O MCP local em `http://127.0.0.1:3900/mcp/` respondeu com VoiceStudio 0.6.1 e OmniVoice em CPU. O histórico confirma cinco tomadas em português com 16 passos. São fontes para edição, sem aprovação ou entrega.

| Edição | Trecho | Voz | WAV | Segundos |
| --- | --- | --- | --- | ---: |
| B9 de 02/12 | Final do OFF sobre os desafios do Judiciário | Samuel | `9c33ded8.wav` | 20.47 |
| B9 de 02/12 | Metas nacionais, com data por extenso e correção de “Justiçae” | Samuel | `6e3669e7.wav` | 19.19 |
| NJUD 2009 | Cabeça 2 | Lívia | `cde08b4a.wav` | 13.27 |
| NJUD 2009 | Cabeça 3 | Lívia | `aaf5b15d.wav` | 15.67 |
| NJUD 2009 | Cabeça 4 | Lívia | `b4c6699a.wav` | 16.47 |

## Como recuperar as tomadas

1. Confira o campo `output_path` de cada geração. Nesta instalação a saída aponta para `outputs/rotina-radio/2026-11-08/fontes-tts`, inclusive para dezembro.
2. Consulte `get_generation` pelo identificador sem extensão. Confira texto e perfil antes de copiar para a pasta de trabalho da edição. Preserve o WAV original.
3. Na montagem do B9, use a tomada das metas antes do trecho sobre Fortaleza. O final vem após a Estratégia Nacional 2027–2032. Compare com as tomadas anteriores para evitar repetição.
4. Confira as três cabeças do jornal com os OFFs de Leonardo. Revise a data do encerramento, pois o roteiro menciona novembro e a edição é de 2 de dezembro. Verifique a duração máxima de cinco minutos antes de liberar o master.
