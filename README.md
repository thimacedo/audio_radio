# Rádio Justiça Potiguar | audio_radio

Repositório de **documentação, especificações e registros de produção** da Rádio Justiça Potiguar.

Este repositório reúne orientações editoriais e técnicas, conferências, atribuições de locução e registros de acompanhamento da produção. Ele **não deve ser confundido** com um aplicativo do Google AI Studio nem com o repositório de execução do pipeline de áudio.

## Comece aqui

- **[START_HERE.md](START_HERE.md)**: guia de retomada para operador ou nova IA; pré-requisitos, controle de fila, validação e limites do que está versionado.
- **[AGENTS.md](AGENTS.md)**: instruções de segurança e delegação para agentes.
- **[Orquestração incremental](docs/radio/orquestracao-incremental.md)**: registros agregados verificados, não estado vivo da produção.

## Onde encontrar as informações

- **[`docs/radio/`](docs/radio/)**: documentação e registros da operação da rádio, incluindo conferências e atribuições de locução.
- **[`docs/radio/tomadas-voicestudio-2026-12-13.md`](docs/radio/tomadas-voicestudio-2026-12-13.md)**: registro de tomadas e atribuições do VoiceStudio, sujeito à conferência do estado atual.

Consulte os arquivos e suas datas antes de executar tarefas: registros históricos não representam necessariamente o estado atual das entregas.

## Repositório de execução

O código e os scripts operacionais do pipeline são mantidos separadamente em **[agente_radio](https://github.com/thimacedo/agente_radio)**. A produção utiliza ferramentas e serviços conforme a configuração de cada estação, incluindo Codex, VoiceStudio, Google Drive e, quando disponível, Antigravity. O Honcho pode fornecer memória auxiliar, mas não substitui as regras oficiais nem a verificação dos arquivos.

## Princípios de operação

1. Preservar os arquivos originais e as versões já aprovadas.
2. Verificar o estado real dos materiais e dos serviços antes de processar.
3. Reutilizar locuções existentes e válidas, evitando sínteses duplicadas.
4. Respeitar as atribuições de voz e os bloqueios de aprovação editorial.
5. Validar integridade, conteúdo e parâmetros técnicos antes da entrega.
6. Registrar alterações e evidências de validação de maneira rastreável.
7. Não incluir credenciais, tokens ou arquivos sensíveis nos commits.

## Como contribuir ou retomar o trabalho

1. Consulte a documentação relevante em `docs/radio/`.
2. Verifique as alterações recentes e as pendências antes de iniciar.
3. Para executar o pipeline, utilize as instruções e dependências do repositório `agente_radio`.
4. Registre aqui mudanças em regras, especificações e conferências, sem substituir registros anteriores silenciosamente.

> **Nota:** instruções genéricas como `npm install`, `GEMINI_API_KEY` e `npm run dev` pertenciam a um README padrão do AI Studio e não descreviam corretamente a finalidade deste repositório. A configuração de execução deve ser consultada no projeto operacional correspondente.
