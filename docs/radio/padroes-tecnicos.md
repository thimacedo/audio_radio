# Padrões técnicos e nomenclatura

## Estrutura sugerida
```text
PROGRAMA/
  AAAA/
    AAAA-MM-DD_EPISODIO/
      00_BRUTOS/
      01_REFERENCIAS/
      02_PROJETO/
      03_RECURSOS/
      04_REVISOES/
      05_MASTER/
      06_PUBLICACAO/
      07_REGISTROS/
```
Adapte a estrutura às pastas existentes antes de automatizar qualquer movimentação.

## Nome de arquivo sugerido
`PROGRAMA_AAAA-MM-DD_EP###_TIPO_R##.ext`

Exemplo fictício: `MEMORIA_DA_JUSTICA_2026-12-12_EP001_MASTER_R02.wav`.

Evitar caracteres proibidos pelo Windows, espaços finais e nomes ambíguos como `final_final2`. O identificador de episódio não deve ser inferido da data sem confirmação.

## Ficha de parâmetros por destino
| Campo | Valor aprovado |
|---|---|
| Destino | A definir |
| Codec/container | A definir |
| Sample rate | A definir |
| Bit depth/bitrate | A definir |
| Canais | A definir |
| Loudness integrado | A definir |
| True peak máximo | A definir |
| Duração/limites | A definir |
| Responsável pela aprovação | A definir |

**Atenção:** não aplicar um padrão de loudness arbitrário a todas as saídas. Broadcast, streaming e arquivo podem exigir perfis diferentes.

## Metadados mínimos
ID do episódio; nome do programa; título; data; versão; duração; fonte; editor; revisão editorial; revisão técnica; aprovador; destino; URL de publicação; hash do arquivo; observações.

## Controle de versões
`R01` primeira versão de revisão; `R02` correção; `MASTER` somente após aprovação. Não sobrescrever revisões anteriores. Mudanças de conteúdo exigem nova aprovação editorial; alterações técnicas exigem nova conferência técnica.
