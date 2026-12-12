# Produção de locuções faltantes com VoiceStudio: regra operacional

**Origem:** orientação do produtor técnico em 12/12/2026 e histórico de operação. **Estado:** procedimento definido; execução e disponibilidade do serviço ainda não verificadas nesta sessão.

## Ferramenta e perfis
VoiceStudio local: `http://127.0.0.1:3900/v1`; integração MCP historicamente configurada em `/mcp/`. O endereço `127.0.0.1` só funciona na **máquina onde o serviço roda**, não em outras estações. Não publicar a API sem autenticação/rede privada.

| Perfil de voz | Identificação | ID do clone | Regra |
|---|---|---|---|
| Leonardo | Leonardo Almeida | Confirmar na API local | Trechos cuja locução original ou atribuição aprovada seja Leonardo |
| Lívia | Lívia Rodrigues | Confirmar na API local | Trechos cuja locução original ou atribuição aprovada seja Lívia |
| Samuel | Samuel Ferreira | `8e25cb9a` (registro histórico; revalidar) | Trechos cuja locução original ou atribuição aprovada seja Samuel |

**Não dividir por rodízio cego.** Distribuir entre os três clones conforme identidade vocal do episódio, papel editorial e roteiro aprovado. Para boletins novos sem voz definida, a distribuição de carga só ocorre após atribuição editorial registrada.

## Fluxo obrigatório
1. Localizar o roteiro e buscar áudio existente, incluindo variantes de nome, masters, backups e arquivos de gravação; não sintetizar o que já existe e está íntegro.
2. Abrir ocorrência de ausência com ID do episódio, trecho exato, roteiro fonte, data, voz, prioridade e destino.
3. Separar roteiro em segmentos por locutor e função (cabeça, OFF, passagem, encerramento); validar nomes, datas e pronúncias.
4. Consultar a lista real de clones do VoiceStudio; conferir os IDs, estado do serviço e permissão de uso de cada voz.
5. Gerar **somente o trecho ausente** na voz correspondente, com parâmetros do perfil de produção e sem modificar o texto aprovado.
6. Conferir cada saída por reprodução e medição (duração, sample rate, canais, clipping, silêncios, pronúncia, ritmo, inteligibilidade); reprovar saídas inadequadas.
7. Integrar ao projeto com os áudios originais, preservando a origem, aplicando transições e tratamento compatíveis.
8. Revisar integralmente o episódio; documentar quais trechos foram gerados sinteticamente, voz usada, parâmetros, versões e aprovações.
9. Exportar master, validar hash, registrar caminho UNC real, realizar aprovação editorial/técnica e publicar somente após validação.
10. Atualizar o painel de produção apenas depois de confirmar o arquivo final e o status real de publicação.

## Ordem de trabalho
**Boletins → NJUD → Giro**, com processamento pesado sequencial para evitar competição de recursos. Priorizar prazos atuais e correções urgentes.

## Casos já identificados
- **NJUD 1972:** apresentação Lívia e OFFs Samuel no roteiro. Conferir ausência real antes de gerar.
- **NJUD 1973:** apresentação Leonardo; créditos e marcações de OFFs divergentes entre Samuel e Lívia. **Bloqueado para síntese dos OFFs até validação da atribuição**.
- **NJUD 1947:** apresentação Lívia, OFFs Samuel; áudio não encontrado no controle histórico, confirmar arquivos atuais.
- **Boletins 11/12 B1, B2, B3:** redator Leonardo, mas campo de locutor em branco. **Não assumir que redator é locutor**; validar atribuição de voz antes da geração.

## Manifesto mínimo por trecho
```json
{
  "item_id": "RAD-EPISODIO-ID",
  "segmento_id": "OFF-01",
  "roteiro_drive_id": "ID_REAL",
  "texto_aprovado_sha256": "HASH",
  "voz": "Leonardo|Lívia|Samuel",
  "voice_id": "ID_VERIFICADO_NA_API",
  "origem": "voice_studio_clone",
  "motivo": "audio_ausente_confirmado",
  "parametros": {},
  "arquivo_gerado": "CAMINHO_UNC_REAL",
  "sha256_audio": "HASH",
  "revisao_humana": "PENDENTE",
  "aprovacao_editorial": "PENDENTE",
  "aprovacao_tecnica": "PENDENTE"
}
```

## Condições de bloqueio
- Serviço VoiceStudio inacessível ou clone não encontrado.
- Áudio existente ainda não procurado adequadamente.
- Roteiro não aprovado ou divergência de atribuição vocal.
- Falta de autorização válida para uso da voz no contexto pretendido.
- Ausência de revisão humana de conteúdo e qualidade.
- Destino de armazenamento não validado.

**Nota:** este arquivo define a regra solicitada; não afirma que gravações tenham sido geradas nesta sessão.
