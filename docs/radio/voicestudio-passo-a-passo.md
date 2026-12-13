# VoiceStudio na Rádio Justiça Potiguar

Guia de operação local · 13 de dezembro de 2026 · VoiceStudio 0.5.8

O objetivo é produzir a fala que falta, preservar as gravações aproveitáveis e entregar cada master aprovado na pasta do programa. A [regra de distribuição de vozes](voicestudio-clones-producao.md) orienta a escolha do perfil.

## 1. Identificar o trecho

1. Abra o roteiro e confira data, edição, cabeça, OFF, assinatura e créditos. Compare o texto com o título da pasta. O redator não determina a voz.
2. Busque o MP3 final e os brutos também em **01_ROTEIROS**, nos lotes por dia e nos backups. Em dezembro, os arquivos de B1 a B7 ficavam juntos nas pastas de 1º e 2 de dezembro.
3. Escute o trecho. Preserve a gravação se a omissão mantiver o sentido e os dados essenciais. Corrija valores, prazos, contatos e mudanças de sentido. Marque o intervalo original em segundos e registre o texto a inserir.
4. Separe projetos por programa, dia e edição. Guarde o original e trabalhe em uma nova versão. Mantenha os dados de voz e os arquivos de referência na estação local.

## 2. Iniciar o serviço

Abra VoiceStudio na estação de produção. A primeira carga do modelo pode demorar. No PowerShell, verifique o serviço.

```powershell
$base = 'http://127.0.0.1:3900'
Invoke-RestMethod -Uri "$base/health" -TimeoutSec 15
```

Aguarde `status = ok`. Durante a inicialização, a resposta pode ser 503 com `starting`. Conexão recusada indica que a porta ainda não atende. Confira se o aplicativo iniciou e leia o fim do log antes de abrir outra instância.

```powershell
$vs = 'F:\soundvoice\VoiceStudio'
Get-Content -LiteralPath "$vs\data\omnivoice.log" -Tail 25
```

O gravador desta estação usa **MCP em /mcp/**. O caminho /v1 atende outra interface. Mantenha a escuta do servidor restrita a 127.0.0.1. O teste de saúde confirma a API. Só a geração de um WAV reproduzível confirma o funcionamento da voz.

## 3. Conferir os perfis

Em Vozes, compare nome, identificador e uma amostra. Os IDs são locais e podem mudar se um perfil for recriado.

| Voz | ID conferido | Aplicação |
| --- | --- | --- |
| Leonardo Almeida | `db6f9615` | Complementos da gravação de Leonardo e papéis atribuídos a ele |
| Lívia Rodrigues | `d019eedb` | Apresentação do NJUD 2009 e reportagens do 2010 |
| Samuel Ferreira | `8e25cb9a` | Perfil de referência curta v02, distinto do perfil antigo SAMUEL |

Se a interface não mostrar os IDs, consulte o cadastro em modo de leitura. A consulta abaixo não altera o banco.

```powershell
$raiz = 'E:\02_Projetos_Trabalho\Projetos_Ativos\agente_radio'
$py = "$raiz\.venv_pipeline\Scripts\python.exe"
& $py -c "import sqlite3,sys,pathlib; db=sqlite3.connect(pathlib.Path(sys.argv[1]).as_uri()+'?mode=ro',uri=True); print(db.execute('SELECT id,name FROM voice_profiles').fetchall())" "$vs\data\omnivoice.db"
```

Se a mesma pessoa já iniciou a nota, mantenha a voz. Para uma peça integral sem locutor indicado, registre a atribuição entre os três perfis antes da síntese. Confira o nome falado na assinatura.

## 4. Preparar a fila

O exemplo usa os scripts locais que funcionaram nesta estação. Eles ficam nos diretórios de produção datados. Confirme os caminhos antes de executar em outro computador.

```powershell
$rotina = Join-Path $raiz 'outputs\rotina-radio\2026-11-27'
$gravar = Join-Path $rotina 'voicestudio-05-11\gravar.py'
$montar = Join-Path $rotina 'montar_hibrido.py'
$finalizar = Join-Path $rotina 'finalizar_hibridos.py'
$pyw = Join-Path $raiz '.venv_pipeline\Scripts\pythonw.exe'
$gravar, $montar, $finalizar, $pyw | ForEach-Object { Get-Item -LiteralPath $_ }
```

Na pasta do dia, use `roteiros/B6.txt` para o texto oficial e `voicestudio/fila.json` para os trechos. O nome de cada item deve ser único na pasta e não conter caminhos. Exemplo de uma única correção.

```json
[
  {
    "name": "B6_prazo_v2",
    "locutor": "Leonardo",
    "voice": "db6f9615",
    "text": "O prazo para o envio das informações é de trinta dias."
  }
]
```

Divida textos longos em períodos completos. O planejador local usa cerca de 340 caracteres por bloco. Números extensos, siglas e endereços precisam de revisão de pronúncia. Para R$ 2.361.397,40, use “dois milhões, trezentos e sessenta e um mil, trezentos e noventa e sete reais e quarenta centavos”. Mantenha a grafia original no roteiro.

## 5. Gerar sem abrir janelas repetidas

Execute primeiro um único trecho. Informe a pasta real do dia que contém a fila. Use um arquivo de log por execução.

```powershell
$dia = Read-Host 'Caminho absoluto da pasta do dia'
$fila = Join-Path $dia 'voicestudio\fila.json'
Get-Content -LiteralPath $fila -Raw -Encoding UTF8 | ConvertFrom-Json |
    Select-Object name,locutor,voice,text
$prefixo = Join-Path $dia ('voz-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
$job = Start-Process -FilePath $pyw -WorkingDirectory $raiz -WindowStyle Hidden -PassThru -ArgumentList @('-u', ('"{0}"' -f $gravar), ('"{0}"' -f $fila)) -RedirectStandardOutput "$prefixo.log" -RedirectStandardError "$prefixo.err"
$job.Id
Get-Content -LiteralPath "$prefixo.log" -Tail 10
Get-Content -LiteralPath "$prefixo.err" -Tail 10
```

O script inicializa uma sessão MCP, envia `notifications/initialized` e chama `generate_speech` por `tools/call`. Os parâmetros usados foram `text`, `profile_id`, `language="pt"`, `steps=16` e `format="wav"`. Confira o português brasileiro na reprodução. A resposta traz o áudio ou um identificador para recuperar o WAV em `data/outputs`.

Para etapas Python que iniciam FFmpeg ou FFprobe, use `creationflags=subprocess.CREATE_NO_WINDOW` nos subprocessos Windows. Evite consoles separados. Fechar um console ativo já interrompeu uma transcrição e uma normalização.

## 6. Validar e retomar

Confira o WAV e o JSON de mesmo nome. Compare texto, perfil, duração, ID do áudio e SHA-256. O gravador pula WAVs existentes, inclusive se o texto da fila mudar. Use outro nome para uma nova tomada.

```powershell
$itens = Get-Content -LiteralPath $fila -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($item in $itens) {
    $stem = Join-Path $dia ('voicestudio\' + $item.name)
    if (!(Test-Path -LiteralPath "$stem.wav") -or !(Test-Path -LiteralPath "$stem.json")) {
        Write-Warning ("Pendente " + $item.name)
        continue
    }
    $meta = Get-Content -LiteralPath "$stem.json" -Raw -Encoding UTF8 | ConvertFrom-Json
    $hash = (Get-FileHash -LiteralPath "$stem.wav" -Algorithm SHA256).Hash
    if ($hash -ne $meta.sha256 -or $meta.voice -ne $item.voice -or $meta.text -cne $item.text) {
        Write-Warning ("Divergência " + $item.name)
        continue
    }
    & ffprobe -v error -show_entries stream=sample_rate,channels,duration -of json "$stem.wav"
    & ffmpeg -nostdin -v error -xerror -i "$stem.wav" -f null -
    if ($LASTEXITCODE -ne 0) { Write-Warning ("Falha de áudio " + $item.name) }
}
```

Escute o começo e o fim, as pausas internas, as sílabas repetidas, os números e a assinatura. Verifique saturação e ruído. Se houver falha, repita somente o bloco afetado. Em caso de interrupção após a síntese, consulte o histórico local e compare o texto exato e o perfil antes de recuperar um WAV. Preserve o ID e recalcule o hash.

## 7. Montar e conferir o programa

- **Boletim.** No plano de cortes, intervalos `[início, fim]` indicam segundos no bruto e nomes como `"B6_prazo_v2"` apontam para trechos na pasta voicestudio. Passe o plano e o número do boletim a `montar_hibrido.py`. Confira a pré-montagem e o JSON de origem. Passe a pasta do dia e o número a `finalizar_hibridos.py` com `scripts_pipeline` no PYTHONPATH. Esse script gera candidatos. Corrija o [início da vinheta de encerramento](boletins-cortes-2026-12-13.md) em cópia se houver resíduo da assinatura.
- **NJUD.** Separe quatro cabeças e quatro corpos. Respeite apresentação e reportagem. Confira a data na abertura e no encerramento. Os roteiros 2009 e 2010 traziam novembro no encerramento de edições de dezembro. Confira o teto de cinco minutos dos roteiros.
- **Giro.** Mantenha a nota inteira, com cabeça e OFF, sem as vinhetas do boletim. Confirme a comarca, a janela de coleta e a passagem entre notas.

## 8. Entregar e registrar

Após a montagem, escute o master e confira a auditoria. No boletim, `tecnico_ok=true` com `conteudo_liberado=false` ainda indica candidato. Corrija o problema de origem e refaça a auditoria. Registre a escuta por IA separadamente da escuta humana.

Sincronize cada master aprovado imediatamente com a rotina do programa. Para boletins novos use `sincronizar_boletim` em `scripts_pipeline/boletim/controle_manifesto.py`. Para corrigir uma entrega, confirme a identidade da edição e preserve o ID remoto ao atualizar a versão. Verifique a pasta online, o ID, o nome e o tamanho. Confira o SHA-256 entre o master e o espelho. Registre separadamente a atualização da planilha.

## 9. Resolver falhas de inicialização

| Sintoma | Procedimento |
| --- | --- |
| Porta 3900 sem resposta | Confira o aplicativo e o log. Evite iniciar duas instâncias na mesma porta. |
| Falha em torch.Tensor ou AutoFeatureExtractor | Verifique o ambiente Python do VoiceStudio. Nesta instalação, importar torch antes das rotas e definir o cache do Torch no processo resolveu a falha. |
| Erro de pwd ou registro duplicado no cache | Confirme que USERNAME está definido no processo. Depois de uma importação parcial, reinicie apenas o serviço afetado quando não houver uma gravação ativa. |
| Saúde ok, mas o WAV não aparece | Consulte o log da fila e a conclusão da síntese no log do modelo. O processamento em CPU levou minutos por trecho. Não duplique o pedido enquanto estiver ativo. |
| Valor incorreto ou fala truncada | Escreva a expressão por extenso, encurte o bloco e gere uma nova tomada. Confira a emenda no contexto. |

Na recuperação local, o backend foi iniciado a partir da pasta `project` com o Python do próprio VoiceStudio. Use a alternativa abaixo apenas se a inicialização normal falhar e a porta estiver livre. As variáveis valem para o processo local. Não altere as configurações globais do Windows.

```python
import getpass
import os
from pathlib import Path
import subprocess

base = Path(r"F:\soundvoice\VoiceStudio")
projeto = base / "project"
env = os.environ.copy()
env.update(
    USERNAME=getpass.getuser(),
    OMNIVOICE_DATA_DIR=str(base / "data"),
    OMNIVOICE_CACHE_DIR=str(base / "models"),
    OMNIVOICE_BIND_HOST="127.0.0.1",
    TORCHINDUCTOR_CACHE_DIR=str(base / "tmp" / "torch"),
    PYTHONUTF8="1",
)
with (base / "tmp" / "backend-radio.log").open("ab") as log:
    processo = subprocess.Popen(
        [str(projeto / ".venv/Scripts/python.exe"), "-c",
         "import torch, runpy; runpy.run_module('backend.main', run_name='__main__')"],
        cwd=projeto, env=env, stdout=log, stderr=subprocess.STDOUT,
        creationflags=subprocess.CREATE_NO_WINDOW,
    )
print(processo.pid)
```

Se o processo que chama o Python estiver sem USERNAME, execute a recuperação a partir do PowerShell da conta local com o nome de usuário já definido. Repita o teste de saúde e a geração de um trecho antes de retomar o lote.
