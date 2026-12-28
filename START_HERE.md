# Comece aqui — retomada operacional

**Objetivo:** orientar uma nova IA ou operador antes de assumir a produção. Este repositório documenta regras e resultados; não entrega, por si só, um ambiente funcional, material de locução nem um runner portátil.

## 1. Referências canônicas

- [Manual editorial/técnico](docs/radio/README.md) e [orquestração incremental](docs/radio/orquestracao-incremental.md): regras, gates, resultados e aprendizado agregado.
- [Pipeline de execução — agente_radio](https://github.com/thimacedo/agente_radio), [instruções de agentes](https://github.com/thimacedo/agente_radio/blob/main/AGENTS.md), [regras de orquestração](https://github.com/thimacedo/agente_radio/blob/main/docs/REGRAS_ORQUESTRACAO.md), [descoberta de ambiente](https://github.com/thimacedo/agente_radio/blob/main/docs/DRIVE_AUTOMATICO.md).
- [README operacional](https://github.com/thimacedo/agente_radio/blob/main/README.md), [wrapper de desenvolvimento](https://github.com/thimacedo/agente_radio/blob/main/dev.ps1) e [montagem de jornais](https://github.com/thimacedo/agente_radio/blob/main/scripts_pipeline/montagem_jornais.py) são entradas versionadas; confira a versão, os argumentos e as dependências reais. Não presuma que um script experimental ou runner local esteja versionado.

## 2. Pré-requisitos e início seguro

1. Obtenha acesso autorizado à estação de execução Windows/PowerShell (ou ambiente compatível explicitamente validado), ao checkout operacional, ao VoiceStudio local, aos arquivos de origem, aos assets oficiais e ao Drive/planilha autorizados. A disponibilidade de um conector não prova acesso ao áudio local, à voz correta nem à publicação.
2. Confira a branch, versão e alterações locais, sem reset, limpeza, atualização destrutiva ou instalação automática. Use somente staging saudável e isolado; não acesse volume sob alerta nem presuma letras de unidade, clones de voz ou caminhos de outra máquina. Preserve o acervo original.
3. Confirme Python/FFmpeg/ffprobe e dependências conforme README operacional; faça primeiro uma validação somente leitura do ambiente e testes/dry-run isolados. Em checkout saudável, o wrapper documenta `./dev.ps1 ambiente` para diagnóstico sem gravação; consulte a ajuda dos comandos e a versão antes de qualquer execução. Não rode setup, backend ou pipeline indiscriminadamente.
4. Antes de POST de síntese, validar roteiro/versão, locução atribuída, manifestos, arquivos reutilizáveis por identidade e integridade, assets e estimativa de duração; confirmar saúde do serviço, memória e ausência de outro executor pesado. Se insumo/voz/integração estiver indisponível ou o dry-run falhar, reter sem forçar.

## 3. Orquestração e entrega

- WIP de um executor pesado (síntese/ASR intensiva); preparação e gate leve independentes em lotes disjuntos. Não interromper execução saudável; preservar checkpoint e reutilizar as tomadas válidas. Priorizar o estoque existente que possa ser reconciliado com prova, depois correções e novas sínteses elegíveis.
- Gate independente: comprovar identidade de edição, fonte, vozes, fatos e conteúdo integral, parâmetros técnicos, integridade e decodificação. Verificação focal resolve dúvidas localizadas; ambiguidades críticas permanecem retidas. Evidência acústica exploratória não substitui prova editorial. Para jornais, cinco minutos são referência; extensão autorizada preserva conteúdo integral e respeita o teto técnico vigente.
- Publicação: um escritor por vez; conferir árvore canônica completa, parent, data, nome, ausência de equivalente/duplicata e autorização antes de escrita. Para substituição autorizada de master existente, backup/revisão anterior e identidade preservados; não criar cópia com novo ID. Readback remoto conferindo identidade, tamanho, integridade, parent, permissões e listagem única. Só então atualizar o registro específico, com backup e comparação de células. Falha, quota ou divergência implica HOLD; não repetir upload, não inventar recibo, não ampliar autorização.
- Medir separadamente: candidato local, master existente, gate aprovado, publicação confirmada, reconciliação integral, retenções e quantidade ausente. Entrega somente após prova completa; não duplicar crédito por agente. Relatórios comparativos por janela e função usam evidência, não atividade intermediária; custo de tokens ausente é N/D.

## 4. Checkpoint histórico — 28/12/2026 (revalidar)

- Boletins: 245/268 verificados; dezembro 169/169; demais pendências retidas.
- Programa semanal: 50/50 masters no calendário até o recesso, sem equivaler a aprovação editorial.
- Programa diário: 5/32 validações formais, 26/32 masters físicos, seis ausentes. Auditoria de 19 edições de novembro: 18 masters distintos com retenções estruturais e um conflito entre edições; não confundir presença física com entrega.
- Ordem de trabalho: edição 2000 em execução (na checagem, 10 de 27 novas tomadas e sete reaproveitadas), edição 1993 preparada para avaliação/dispatch posterior; não iniciar novo executor sem revalidar o slot. Dez substituições de novembro foram autorizadas em escopo específico para atualização in-place com backup; não é autorização permanente nem para outros arquivos. A lista de identidades, autorizações, fontes, versões, proofs e recibos está no ambiente privado e deve ser recuperada e conferida pelo responsável, nunca inferida do GitHub.

**Limite de portabilidade:** a documentação permite compreender a metodologia, não reproduzir automaticamente o estado de uma estação. Utilitários auxiliares locais de guard e resumo incremental não têm disponibilidade versionada garantida. Código portátil requer configuração sintética de exemplo, sem mapas reais; testes que dependem de provas de produção devem ser substituídos por fixtures sintéticas antes de distribuição. O operador fornece política canônica autorizada, caminhos locais e perfil/endpoint de voz, assets, fonte, snapshot e lease vigentes. Antes de executar, recuperar os manifestos e recibos autorizados, validar o ambiente e obter a decisão necessária para qualquer escrita. Não exportar insumos, perfis de voz, caminhos privados, IDs, logs, credenciais ou hashes concretos para este repositório.
