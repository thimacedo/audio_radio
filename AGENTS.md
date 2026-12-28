# Instruções para agentes — audio_radio

Este repositório é somente a referência documental da operação de rádio. Antes de agir, leia [START_HERE.md](START_HERE.md), o [manual](docs/radio/README.md) e os [registros incrementais](docs/radio/orquestracao-incremental.md). O pipeline operacional está em [agente_radio](https://github.com/thimacedo/agente_radio); siga suas instruções de agentes e valide sua versão local.

- Identifique o programa, a edição, a fonte autorizada e o estado real do item. Não execute produção com base apenas em um relato ou checkpoint histórico.
- Mantenha um executor pesado e um escritor remoto por vez. Preserve fontes, versões aprovadas, configurações e bloqueios; não force sincronização nem sobrescreva masters.
- Reaproveite tomadas com identidade e integridade comprovadas. Separe preparação, síntese, gate editorial/técnico, publicação e reconciliação por recibo/readback.
- A autorização de uma tarefa não transfere privilégios para outro programa ou arquivo. Sem prova, pare e registre a retenção; não invente nomes, posições de fila, fontes, caminhos, credenciais ou aprovações.
- Não publique dados privados, arquivos de produção, logs, recibos particulares, credenciais, hashes específicos ou identificadores de terceiros. Registre somente resultados agregados e verificáveis.
