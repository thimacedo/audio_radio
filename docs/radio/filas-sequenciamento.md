# Sequenciamento de produção, filas e prioridades

**Status:** padrão proposto; precisa ser conciliado com a operação real antes de ativar automações.

## Fluxo e filas
```mermaid
flowchart LR
 A[ENTRADA] --> B[TRIAGEM]
 B --> C{Faltam materiais?}
 C -- Sim --> D[AGUARDANDO_MATERIAL]
 D --> B
 C -- Não --> E[PRONTO_PARA_EDICAO]
 E --> F[EM_EDICAO]
 F --> G{Falta voz?}
 G -- Sim --> H[AGUARDANDO_GRAVACAO]
 H --> I[GRAVACAO_RECEBIDA]
 I --> F
 G -- Não --> J[REVISAO_EDITORIAL]
 J -- Reprovado --> K[CORRECAO]
 K --> F
 J -- Aprovado --> L[REVISAO_TECNICA]
 L -- Reprovado --> K
 L -- Aprovado --> M[APROVADO]
 M --> N[FILA_PUBLICACAO]
 N --> O[PUBLICADO]
 O --> P[ARQUIVADO]
```

## Fila não é pasta
Cada item deve possuir um registro único (ID) com `programa`, `episodio`, `tipo`, `status`, `prioridade`, `prazo`, `responsavel`, `dependencias`, `versao`, `origem`, `destino`, `ultima_atualizacao` e `historico`. As pastas armazenam os artefatos, mas **o status oficial é o registro**, para evitar que movimentações de arquivos quebrem referências de projetos.

## Ordenação sugerida
1. Bloqueios de publicação já agendada e correções factuais urgentes.
2. Prazo de publicação confirmado (menor prazo primeiro).
3. Dependências prontas e duração estimada de execução.
4. Ordem de chegada como desempate.

A prioridade editorial é autorizada por responsável identificado. Não trocar a ordem de episódios apenas pelo nome de arquivo. Um boletim urgente pode passar à frente de um programa longo, mas a decisão deve ficar registrada.

## Sequenciamento interno de cada episódio
1. Conferência de pauta e roteiro.
2. Cabeça/abertura.
3. Blocos de conteúdo, sonoras e OFFs, na ordem do roteiro aprovado.
4. Passagens, transições e vinhetas nos pontos aprovados.
5. Encerramento, créditos e oferecimentos, se houver.
6. Escuta completa e aprovação.
A ordem específica de cada programa deve ser preenchida na ficha de programa; **não presumir** que NJUD, Giro, Memória da Justiça e boletins compartilhem a mesma estrutura.

## Pendências de voz como subfila
`SOLICITADA → ROTEIRO_APROVADO → VOZ_DESIGNADA → AGENDADA → GRAVADA → VALIDADA → INSERIDA → CONFERIDA → ENCERRADA`. Cada pendência referencia um episódio e um timecode, nunca apenas uma mensagem de chat.

## Concorrência e bloqueios
Um editor assume a edição de um episódio por vez, com indicação de responsável e revisão. Não permitir duas alterações simultâneas no mesmo projeto sem mecanismo de bloqueio e resolução de conflito. Arquivos `MASTER` aprovados são imutáveis; correções criam nova revisão.

## Regras de automação futura
- A fila é persistida em banco/arquivo transacional com backup, e não inferida apenas do nome de diretórios.
- Mudanças de estado precisam de evento auditável (autor, instante, motivo).
- Ações repetidas devem ser idempotentes, com chave única por episódio/revisão/operação.
- Tentativas automáticas têm limite, espera progressiva e fila de erros.
- Falhas de rede não devem provocar exclusão, sobrescrita ou dupla publicação.
- Reprocessar apenas com revisão e autorização quando houver efeitos externos.
- Métricas: tempo em cada fila, bloqueios por motivo, regravações, revisões, publicações dentro do prazo e retrabalho.

## Exemplo de registro (fictício)
```json
{
  "id": "RAD-2026-000001",
  "programa": "MEMORIA_DA_JUSTICA",
  "episodio": "EP001",
  "tipo": "programa",
  "status": "AGUARDANDO_GRAVACAO",
  "prioridade": "NORMAL",
  "prazo": null,
  "responsavel": null,
  "dependencias": ["VOZ-2026-000001"],
  "revisao": "R01",
  "origem": null,
  "destino": null
}
```
