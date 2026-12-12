# Endereçamento de pastas compartilhadas e acesso entre máquinas

**Status:** arquitetura recomendada; nenhum servidor, compartilhamento, letra de unidade ou permissão real foi confirmado. **Não executar migração automática** com base neste documento.

## Princípio: UNC como endereço canônico
No Windows, usar **caminhos UNC** (`\\SERVIDOR\COMPARTILHAMENTO\...`) para que ILHA-01, outros PCs e agentes encontrem o mesmo arquivo. Letras como `D:\`, `E:\` e `P:\` são locais a cada máquina e não devem ser a identidade permanente de um projeto.

**Exemplo ilustrativo, não endereço existente:**
```text
\\RADIO-FILES\ProducaoRadio\
  00_ENTRADA\
  01_PROGRAMAS\
    MEMORIA_DA_JUSTICA\
      2026\
        EPISODIO_ID\
          00_BRUTOS\
          01_ROTEIRO\
          02_PROJETO\
          03_VOZES_PENDENTES\
          04_REGRAVACOES\
          05_REVISOES\
          06_MASTER\
          07_PUBLICACAO\
          08_LOGS\
    NJUD\
    GIRO\
    BOLETINS\
  02_BIBLIOTECA_SONORA\
    VINHETAS\
    TRILHAS_LICENCIADAS\
    EFEITOS\
  03_MODELOS\
  04_FILAS_E_REGISTROS\
  05_EXPORTACOES\
  06_ARQUIVO\
  07_BACKUPS_CONTROLADOS\
```
Backups devem ter ao menos uma cópia **independente** do servidor principal; uma pasta chamada BACKUPS no mesmo disco não é proteção suficiente.

## Mapa de endereços a validar
| Papel | Endereço canônico | Caminho local conhecido | Estado |
|---|---|---|---|
| Raiz da produção | `\\RADIO-FILES\ProducaoRadio` (exemplo) | A levantar | NÃO VALIDADO |
| Entrada de gravações | `...\00_ENTRADA` | A levantar | NÃO VALIDADO |
| Programas | `...\01_PROGRAMAS` | A levantar | NÃO VALIDADO |
| Biblioteca sonora | `...\02_BIBLIOTECA_SONORA` | A levantar | NÃO VALIDADO |
| Fila e metadados | `...\04_FILAS_E_REGISTROS` | A levantar | NÃO VALIDADO |
| Masters | `...\05_EXPORTACOES` | A levantar | NÃO VALIDADO |
| Arquivo | `...\06_ARQUIVO` | A levantar | NÃO VALIDADO |

## Implantação segura
1. Inventariar máquinas, hostname, IP, discos, compartilhamentos SMB, permissões e caminhos dos projetos atuais.
2. Escolher host de arquivos estável (servidor/NAS) e nome DNS resolvível; evitar IP fixo embutido em scripts.
3. Criar compartilhamento SMB com permissões mínimas por função; separar leitura de publicação e escrita de edição.
4. Confirmar acesso autenticado e gravação controlada a partir de **duas máquinas diferentes**.
5. Testar estabilidade, largura de banda, abertura de projeto, reconexão e backup/restauração.
6. Migrar um episódio piloto por **cópia**, verificar hashes e relink de mídia; manter origem até aprovação.
7. Só então atualizar presets, scripts, atalhos e documentação.
8. Registrar caminho anterior → UNC novo → resultado de validação.

## Exemplo de PowerShell somente leitura
```powershell
# Substitua pelo endereço REAL aprovado; exemplo não é um servidor existente.
$raiz = '\\RADIO-FILES\ProducaoRadio'
Test-Path -LiteralPath $raiz
Get-SmbMapping
hostname
```

## Segurança e disponibilidade
Não expor SMB diretamente à internet; acesso remoto somente via solução segura aprovada (por exemplo, VPN corporativa). Usar autenticação nominal, auditoria e backup testado. Não guardar senhas em scripts nem publicar caminhos privados completos com credenciais ou dados sensíveis no GitHub público.

## Arquivos de projeto e mídia
Alguns editores armazenam referências absolutas e exigem reconexão de mídia após a mudança. Validar em projeto piloto antes de padronizar. Evitar edição simultânea de um mesmo projeto em rede sem suporte do aplicativo; em caso de limitação, editar em cópia local controlada e sincronizar por versão aprovada.

## Registro por estação (preencher internamente)
```text
Estação:
Hostname:
Usuário/função:
Compartilhamento:
Caminho UNC validado:
Caminho local anterior:
Permissão (R/RW):
Software de edição:
Teste de leitura:
Teste de escrita:
Teste de projeto:
Teste de restauração:
Responsável:
Data:
```
