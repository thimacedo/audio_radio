# Mapa mestre da operação da rádio

**Versão 0.2 — mapa de referência, não auditoria concluída.**

```mermaid
flowchart TD
 A[Demanda / pauta] --> B[Cadastro do episódio]
 B --> C[Recebimento de roteiros, gravações e recursos]
 C --> D{Material completo?}
 D -- Não --> E[Pendência e solicitação de gravação]
 E --> F[Designação de voz e janela de gravação]
 F --> G[Gravação / regravação]
 G --> H[Validação do take]
 H --> C
 D -- Sim --> I[Ingestão, backup e inventário]
 I --> J[Decupagem com timecodes]
 J --> K[Montagem editorial]
 K --> L[Tratamento, mixagem e sonorização]
 L --> M[Revisão editorial]
 M --> N{Aprovado?}
 N -- Não --> O[Lista de correções por timecode]
 O --> E
 N -- Sim --> P[Revisão técnica]
 P --> Q{Aprovado?}
 Q -- Não --> L
 Q -- Sim --> R[Master + hash + registro]
 R --> S[Publicação]
 S --> T[Conferência do item publicado]
 T --> U[Arquivamento e métricas]
```

## Domínios de controle
| Domínio | Registro obrigatório | Decisão |
|---|---|---|
| Pauta | ID, objetivo, fontes, prazo | Produção/editorial |
| Voz | trecho, papel, disponibilidade, autorização | Coordenação de locução |
| Gravação | roteiro, take, condições técnicas | Operação de áudio |
| Edição | projeto, EDL/timecodes, revisões | Editor |
| Conteúdo | fidelidade, atribuição, riscos | Responsável editorial |
| Qualidade | escuta, medição, parâmetros do destino | Revisor técnico |
| Distribuição | aprovação, arquivo, URL, horário | Publicador |
| Arquivo | integridade, retenção, restauração | Responsável pelo acervo |

## Regra de ouro
Uma pendência de voz nunca deve ser corrigida silenciosamente com fala sintética, voz de outra pessoa, montagem que altere o sentido ou substituição não aprovada. A designação deve considerar **papel editorial e autorização**, não apenas quem estiver disponível.

## Estados sugeridos
`NOVO`, `AGUARDANDO_MATERIAL`, `AGUARDANDO_VOZ`, `EM_EDICAO`, `EM_REVISAO`, `CORRECAO`, `APROVADO`, `PUBLICADO`, `ARQUIVADO`, `BLOQUEADO`.

## Ligações
- [Catálogo dos programas](catalogo-programas.md)
- [Matriz de vozes](matriz-vozes.md)
- [Procedimento de regravação](regravacao.md)
- [Regras editoriais e operacionais](regras.md)
- [Modelos de formulários](formularios.md)
