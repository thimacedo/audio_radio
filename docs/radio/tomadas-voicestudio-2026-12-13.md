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

## NJUD 2009 · ordem das falas de Lívia

O histórico do VoiceStudio registra 127.52 segundos de apresentação antes dos cortes. Intercalar os OFFs de Leonardo e as vinhetas conforme o roteiro. A soma exclui esses elementos e não representa a duração do jornal montado.

| Posição | Arquivo | Segundos |
| --- | --- | ---: |
| Saudação | `5cdf1ef1.wav` | 1.97 |
| Data e chamada | `6163570d.wav` | 7.01 |
| Destaque 1 | `b124ee96.wav` | 5.72 |
| Destaque 2 | `d65fd06e.wav` | 6.84 |
| Destaque 3 | `18348d06.wav` | 6.87 |
| Destaque 4 | `e0ce1bcf.wav` | 7.25 |
| Cabeça 1 | `aac0b8a0.wav` | 13.8 |
| Cabeça 2 | `cde08b4a.wav` | 13.27 |
| Cabeça 3 | `aaf5b15d.wav` | 15.67 |
| Cabeça 4 | `b4c6699a.wav` | 16.47 |
| Encerramento de 02/12 e créditos | `c72e2e08.wav` | 12.67 |
| Programação e site | `bddff018.wav` | 11.11 |
| Redes e despedida | `31f2f0a0.wav` | 8.87 |

A síntese do encerramento usa dezembro. Na revisão automática, o reconhecimento divergiu nos créditos, no endereço do site e nas redes. Conferir por escuta se a voz diz Leonardo Almeida, TJRN.jus.br, @TJRNoficial e @TJRNnotícias. Também conferir as cabeças 2 a 4 e o OFF do B9, em especial a referência a Fachin e a expressão “prestação jurisdicional”. A transcrição automática não confirma erro na fala. Nenhuma dessas tomadas está liberada como master.

## B10 de 02/12 · lista tríplice do TRE-RN

A pasta de origem contém apenas um MP3 identificado como B1 a B7. O B10 não consta entre os masters de dezembro. Para a versão de trabalho, Lívia apresenta e Leonardo lê o OFF. A escolha distribui a reportagem após os OFFs de Lívia no B8 e Samuel no B9. O campo de locutor está vazio.

Na cabeça, identificar a vaga da classe jurista, conforme o corpo da notícia. Distinguir a votação de 2 de dezembro da escolha anterior de 7 de outubro. Manter as três advogadas e os votos divergentes na revisão. Se houver original aproveitável no acervo local, dar preferência a ele.

### Ordem de montagem do B10

São 90.45 segundos brutos. Os textos de entrada e os perfis foram conferidos no histórico. O reconhecimento automático divergiu em “lista tríplice” e nos nomes das candidatas e dos desembargadores. Conferir o áudio antes de aprovar ou regravar. Nenhuma entrega deste boletim foi confirmada.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `ab9cf364.wav` | 8.79 | Tribunal de Justiça do Rio Grande do Norte define nomes para a lista tríplice da classe jurista do Tribunal Regional Eleitoral potiguar. |
| OFF 1 | `641aa0ac.wav` | 14.59 | O Pleno do Tribunal de Justiça do Rio Grande do Norte realizou, na sessão administrativa desta quarta-feira, dois de dezembro, a votação para complementar a lista tríplice, exclusivamente feminina. |
| OFF 2 | `26aba8c6.wav` | 14.63 | As indicadas concorrem à vaga de membro titular da classe jurista do Tribunal Regional Eleitoral do Rio Grande do Norte. A vaga foi aberta com o término do biênio do advogado Daniel Cabral Mariz Maia. |
| OFF 3 | `c0672451.wav` | 12.75 | A votação avaliou os nomes das dez advogadas que tiveram a inscrição deferida. O presidente votou na advogada Karen Vasconcelos dos Santos Lima para a segunda vaga da lista. |
| OFF 4 | `f9e84892.wav` | 11.27 | A indicação recebeu o apoio da maioria dos desembargadores presentes. Os votos contrários foram dos desembargadores Claudio Santos e Dilermando Mota. |
| OFF 5 | `b386bcfe.wav` | 11.59 | Para o terceiro nome da lista, o presidente indicou a advogada Fernanda Fernandes dos Santos. O único voto contrário foi do desembargador Henrique Baltazar. |
| OFF 6 | `00260d29.wav` | 16.83 | A advogada Rúbia Lopes, primeiro nome da lista, foi escolhida por unanimidade na sessão ordinária de sete de outubro. Assim, compõem a lista tríplice Rúbia Lopes, Karen Vasconcelos dos Santos Lima e Fernanda Fernandes dos Santos. |

## Boletins finais de 02/12

A única gravação na pasta diária está identificada como B1 a B7. Para os trechos ausentes dos três boletins seguintes, usar estas atribuições de trabalho. Preservar eventual original válido.

| Boletim | Cabeça | OFF | Conferência editorial |
| --- | --- | --- | --- |
| B11 · TJ Acadêmico | Samuel | Lívia | O roteiro termina em “realizadas pelos”. Encerrar em “discussões jurídicas e administrativas”, sem acrescentar participantes. |
| B12 · Atendimento domiciliar | Leonardo | Samuel | Distinguir o bloqueio de R$ 103.191,72 para três meses da decisão sobre cobertura. |
| B13 · Desabamento em Natal | Lívia | Leonardo | A primeira linha diz B12. O nome no Drive e a planilha concordam em B13. Usar o assunto e a chave B13 para evitar sobrescrever a notícia de saúde. |

### B11 de 02/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 47.07 segundos de locução bruta. O reconhecimento automático divergiu em TJ Acadêmico e nas siglas das universidades. Conferir a pronúncia de UFRN, UERN e Uninassau e o total de 33 estudantes. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `4fa18d37.wav` | 5.75 | Tê Jota Acadêmico recebe estudantes de Direito da U F R N, da Uérne e da Uninassau. |
| OFF 1 | `86266cdf.wav` | 8.79 | O Tribunal de Justiça do Rio Grande do Norte recebeu nesta quarta-feira, dois de dezembro, a visita de trinta e três estudantes de Direito. |
| OFF 2 | `c50ef8e2.wav` | 7.95 | Os alunos são da Universidade Federal do Rio Grande do Norte, da Universidade Estadual do Rio Grande do Norte e da Uninassau. |
| OFF 3 | `71b002c9.wav` | 13.39 | Os universitários participaram de uma edição do Tê Jota Acadêmico. A iniciativa da Secretaria de Comunicação Social do Tribunal aproxima a comunidade acadêmica da atuação institucional do Poder Judiciário. |
| OFF 4 | `239f9a1f.wav` | 11.19 | Os estudantes puderam conhecer, na prática, o funcionamento da Justiça. Eles assistiram à sessão do Tribunal Pleno e acompanharam as discussões jurídicas e administrativas. |

### B12 de 02/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 105.89 segundos de locução bruta. A transcrição identificou os dez mil reais de indenização, mas registrou 133.931 no último OFF. O roteiro e o texto enviado dizem R$ 103.191,72. Conferir o valor por escuta antes de liberar o áudio. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `f88cc0c5.wav` | 7.11 | Justiça determina que plano de saúde custeie atendimento domiciliar para idosa com Alzheimer. |
| OFF 1 | `6af24c9b.wav` | 9.51 | A décima sétima Vara Cível da Comarca de Natal condenou uma operadora de plano de saúde ao pagamento de dez mil reais por danos morais. |
| OFF 2 | `b8ca15d4.wav` | 17.39 | A empresa negou o custeio de tratamento domiciliar para uma paciente de oitenta e oito anos, em estágio terminal da doença de Alzheimer. A sentença determinou que a operadora custeie integralmente o atendimento em regime de vinte e quatro horas. |
| OFF 3 | `e92bf65e.wav` | 21.03 | Segundo os autos do processo, a paciente está acamada e depende integralmente de terceiros para realizar atividades básicas. O quadro clínico inclui disfagia orofaríngea grave, com risco de broncoaspiração, além de incontinência, contraturas articulares e histórico de pneumonia aspirativa. |
| OFF 4 | `c867df07.wav` | 16.39 | Diante da gravidade do quadro, o laudo médico recomendou internação domiciliar em regime integral, com equipe multiprofissional, medicamentos, equipamentos, insumos e suplementação nutricional. A operadora negou o tratamento. |
| OFF 5 | `e8e6d9c5.wav` | 15.47 | Em sua defesa, a empresa alegou que o atendimento domiciliar não está expressamente previsto no rol de procedimentos e eventos em saúde da Agência Nacional de Saúde Suplementar, e que o contrato exclui essa cobertura. |
| OFF 6 | `8f93c957.wav` | 18.99 | Inicialmente, a juíza determinou, por meio de liminar, o fornecimento do atendimento domiciliar. Como a ordem não foi cumprida, houve o bloqueio judicial de cento e três mil, cento e noventa e um reais e setenta e dois centavos, correspondente a três meses de tratamento. |

Como alternativa ao OFF 6 do B12, foram gerados `92bfa19f.wav` (liminar, 5,95 s) e `d14a07ad.wav` (valor, 9,59 s), ambos com Samuel. A transcrição voltou a divergir no valor. Comparar as duas versões por escuta. Não somar as versões nem liberar o boletim sem confirmar os R$ 103.191,72.

### B13 de 02/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 116.31 segundos de locução bruta. A transcrição divergiu na identificação da 10ª Vara Cível e no valor do OFF 3. A alternativa de Leonardo `027680bc.wav` (9,15 s) diz no texto de entrada “Por danos materiais, a indenização foi fixada em cento e quinze mil, duzentos e sessenta e oito reais e vinte e dois centavos.” O reconhecimento recuperou os algarismos de R$ 115.268,22 nessa alternativa, mas divergiu em outras palavras. Comparar por escuta com `4a46333d.wav` e usar uma única leitura. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `4b5470ae.wav` | 6.23 | Empresa será indenizada em cento e quinze mil reais após desabamento de prédio vizinho em Natal. |
| OFF 1 | `990d3d91.wav` | 16.38 | A décima Vara Cível da Comarca de Natal condenou a proprietária de um prédio a indenizar uma empresa pelos danos causados pelo desabamento parcial da construção, que atingiu um imóvel vizinho utilizado como almoxarifado. |
| OFF 2 | `624f56ec.wav` | 11.07 | Na sentença, a Justiça reconheceu a responsabilidade da proprietária pela falta de conservação do prédio, que provocou a queda de parte da estrutura. |
| OFF 3 | `4a46333d.wav` | 8.27 | A ré deverá pagar cento e quinze mil duzentos e sessenta e oito reais e vinte e dois centavos por danos materiais. |
| OFF 4 | `d04bd7a8.wav` | 19.51 | Segundo o processo, em março de dois mil e vinte e cinco, parte da construção vizinha desabou sobre o almoxarifado da empresa, no bairro da Ribeira, em Natal. A queda atingiu a cobertura e a laje, provocou a interdição da área e deixou os materiais armazenados expostos. |
| OFF 5 | `1b8bc3df.wav` | 20.27 | A empresa alegou que o episódio comprometeu suas atividades, gerou prejuízos operacionais e afetou sua imagem e credibilidade perante clientes e fornecedores. A proprietária do imóvel vizinho, embora citada, não apresentou contestação no prazo estabelecido pela Justiça. |
| OFF 6 | `3642ee9b.wav` | 15.35 | Documentos da Defesa Civil e do Instituto do Patrimônio Histórico e Artístico Nacional, anexados ao processo, apontaram que o desabamento foi provocado pelas más condições de conservação do imóvel vizinho. |
| OFF 7 | `223e596a.wav` | 19.23 | As vistorias identificaram fissuras, rachaduras, vegetação incrustada e perda de revestimento na construção de onde partiram os escombros. Também foram constatados danos à cobertura e à laje do imóvel atingido, que passou a necessitar de reparos estruturais. |

## Boletins de 03/12

A pasta diária contém 13 roteiros e nenhuma gravação. Na consulta à pasta de masters, não havia MP3 de 03/12. A busca por outras grafias da data também não retornou áudio correspondente. Conferir o acervo local quando disponível antes da montagem.

Para o B1 sobre a Cosern, Samuel apresenta e Lívia lê a reportagem. A data interna de redação é 02/12. A pasta e a linha 73 da aba DEZ2026 indicam 03/12 como data de produção. A locução não anuncia uma data. Manter os sete mil reais como valor total da condenação e distinguir os pedidos da comerciante da decisão.

### B1 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 87.13 segundos de locução bruta. A transcrição recuperou sete mil reais, mas variou ao identificar a Cosern. Conferir a pronúncia da concessionária na abertura, no primeiro OFF e na defesa. Verificar também a identificação do Juizado Especial Cível e Criminal de São Gonçalo do Amarante. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `3d519806.wav` | 7.15 | Cosern é condenada a indenizar comerciante após cortar energia no mesmo dia do pagamento de acordo. |
| OFF 1 | `38ca6f0c.wav` | 14.95 | A Cosern foi condenada a pagar sete mil reais em indenizações a uma comerciante. A empresa interrompeu o fornecimento de energia elétrica no mesmo dia em que a consumidora fez um acordo para parcelar a dívida e pagou a primeira parcela. |
| OFF 2 | `3ac76205.wav` | 13.35 | A sentença é do Juizado Especial Cível e Criminal da Comarca de São Gonçalo do Amarante. De acordo com o processo, a consumidora é titular da conta de energia de um estabelecimento comercial de lanches e pizzas. |
| OFF 3 | `5e2903ec.wav` | 14.31 | Após receber cobranças que considerou superiores ao seu consumo habitual, ela negociou os débitos com a concessionária e pagou a entrada presencialmente. Mesmo assim, teve o fornecimento de energia elétrica interrompido. |
| OFF 4 | `5d08fd9e.wav` | 15.83 | A comerciante afirmou que a suspensão impediu o funcionamento do estabelecimento e provocou a perda de alimentos e insumos perecíveis que dependiam de refrigeração. Na ação, pediu indenização por danos materiais, danos morais e lucros cessantes. |
| OFF 5 | `c1360918.wav` | 11.87 | Em sua defesa, a Cosern alegou a necessidade de adequação do padrão de entrada de energia, a inexistência de falha na medição e a ausência de prejuízos que justificassem as indenizações. |
| OFF 6 | `df37acb5.wav` | 9.67 | A sentença destacou que o fornecimento de energia elétrica é um serviço público essencial e deve ser prestado de forma contínua, eficiente e adequada. |

### Atribuição do B2 de 03/12

Lívia apresenta e Leonardo lê a decisão da Terceira Câmara Cível. A pasta diária continua sem gravação e a pasta de entrega não contém o B2. O roteiro distingue o prazo de cinco dias para o banco cumprir a ordem da multa diária de R$ 300, limitada inicialmente a 30 dias. Preservar o termo “inicialmente” na edição.

### B2 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 90.17 segundos de locução bruta. O Gemini conferiu apenas a equivalência dos números por extenso no texto. O reconhecimento automático do OFF 2 recuperou cinco dias, R$ 300 e 30 dias, mas divergiu em Instituto Nacional do Seguro Social e na descrição da multa diária. Conferir a frase inteira por escuta, inclusive a condição de descumprimento e o limite inicial. Verificar também a pronúncia de Câmara Cível. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `1ab46af9.wav` | 6.11 | Banco terá cinco dias para liberar acesso a benefício assistencial de pessoa com deficiência. |
| OFF 1 | `acc3ee59.wav` | 17.35 | A terceira Câmara Cível do Tribunal de Justiça do Rio Grande do Norte confirmou uma decisão que determinou a um banco que regularize o cadastro da representação legal de uma pessoa com síndrome de Down e deficiência intelectual severa. |
| OFF 2 | `ad10a108.wav` | 18.07 | A medida garante o acesso aos valores do benefício assistencial pago pelo Instituto Nacional do Seguro Social. O banco terá cinco dias para cumprir a determinação, sob pena de multa diária de trezentos reais, limitada inicialmente a trinta dias. |
| OFF 3 | `6fdb15c8.wav` | 14.27 | Segundo os autos, após o falecimento da antiga curadora do beneficiário, a Justiça nomeou uma nova representante legal. Os dados foram atualizados junto ao Instituto Nacional do Seguro Social. |
| OFF 4 | `32e4e229.wav` | 20.22 | Entretanto, divergências cadastrais internas da instituição financeira continuaram impedindo o acesso aos recursos. Ao recorrer, o banco questionou o prazo estabelecido e a aplicação da multa, alegando a necessidade de observar procedimentos administrativos internos. |
| OFF 5 | `c3d5bdb2.wav` | 14.15 | Para o colegiado, entretanto, a natureza alimentar do benefício justifica a urgência da medida, especialmente por se tratar de recursos destinados à manutenção de uma pessoa com deficiência. |

### Atribuição do B3 de 03/12

Leonardo apresenta e Samuel lê a reportagem sobre ICMS. Não há áudio na pasta diária nem master correspondente na pasta de entrega. Atribuir à empresa a alegação de retenção desde 7 de junho de 2026. O roteiro não informa o resultado do recurso nem ordem específica de liberação. Manter a distinção entre a alegação e a fundamentação da decisão.

### B3 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 90.28 segundos de locução bruta. O reconhecimento do OFF 3 indicou 2016 e inverteu a condição de pagamento. Samuel gravou duas alternativas sequenciais para substituir esse bloco, `4566eb12.wav` (8,87 s) e `2523667b.wav` (7,39 s). A segunda frase recuperou a exigência de pagamento antecipado. Na primeira, o mês e a pronúncia de NIF Caraú continuam incertos. Conferir por escuta a data de 7 de junho de 2026 e o nome do posto. Não concatenar as duas versões. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `b1f5fd9b.wav` | 4.66 | Justiça debate retenção de mercadoria para cobrança de I C M S. |
| OFF 1 | `4a80d7fb.wav` | 14.79 | A terceira Câmara Cível do Tribunal de Justiça do Rio Grande do Norte voltou a debater se a fiscalização estadual pode reter a mercadoria e o veículo transportador até o pagamento do I C M S exigido na operação. |
| OFF 2 | `daeeae53.wav` | 12.43 | O debate ocorreu no julgamento de um recurso de uma empresa especializada em segurança patrimonial, portaria, limpeza e zeladoria, com atuação em diversos estados do Brasil. |
| OFF 3 | `8263a7ec.wav` | 13.79 | A empresa sustentou que os bens permaneciam retidos no posto fiscal Nif Caraú desde sete de junho de dois mil e vinte e seis, e que a liberação estaria condicionada ao pagamento prévio do tributo. |
| OFF 4 | `bac5b66f.wav` | 8.15 | Segundo o recurso, a retenção seria uma forma indireta de coagir o contribuinte a cumprir a obrigação tributária. |
| OFF 5 | `4c8dec3a.wav` | 19.15 | O julgamento destacou que a jurisprudência consolidada do Supremo Tribunal Federal proíbe o uso de mecanismos indiretos de coerção para obrigar o contribuinte a pagar tributos. Esse entendimento consta de súmulas e de orientação firmada em sede de repercussão geral. |
| OFF 6 | `72c19b5b.wav` | 17.31 | Segundo a decisão, a administração tributária dispõe de instrumentos próprios para constituir e cobrar o crédito tributário. Não é legítimo substituir os mecanismos ordinários de cobrança pela apreensão ou retenção de bens do contribuinte. |

### Atribuição do B4 de 03/12

Samuel apresenta e Lívia lê a reportagem. O texto diferencia R$ 7.900 de reembolso dos materiais e R$ 3 mil por danos morais. Corrigir “na rosto” para “no rosto”. Atribuir à operadora a alegação de que os materiais poderiam ser substituídos. Preservar a manifestação da junta médica.

### B4 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 77.41 segundos de locução bruta. A transcrição recuperou os dois valores, mas trocou “dispensáveis” por “indispensáveis” no OFF 6. Na alternativa `1f4d696c.wav` (Lívia, 15,75 s), o reconhecimento recuperou a possibilidade de substituir e dispensar os itens. Comparar por escuta e usar apenas uma versão. Conferir também a pronúncia do diagnóstico e dos materiais cirúrgicos. Texto alternativo — Segundo a operadora, os materiais solicitados poderiam ser substituídos por instrumentos cirúrgicos convencionais. Por isso, a empresa alegou que poderia dispensar esses itens. Uma junta médica também se manifestou pela negativa de cobertura. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `25e425e5.wav` | 8.79 | Plano de saúde é condenado a reembolsar paciente por falta de materiais cirúrgicos e a pagar indenização por danos morais. |
| OFF 1 | `d06799ba.wav` | 10.27 | A terceira Vara do Juizado Especial Cível da Comarca de Natal determinou que uma empresa de plano de saúde reembolse uma paciente em sete mil e novecentos reais. |
| OFF 2 | `382d26bb.wav` | 10.95 | O reembolso é pela compra de materiais cirúrgicos usados na retirada de um tumor ósseo na face. A sentença também condenou a empresa a pagar três mil reais por danos morais. |
| OFF 3 | `85f3b0b8.wav` | 15.71 | Segundo os autos, a paciente foi diagnosticada com rinossinusite crônica associada a um osteoma no seio frontal esquerdo, um tumor ósseo benigno localizado no rosto. A condição provocava obstrução respiratória severa e dores de cabeça diárias. |
| OFF 4 | `4e67fec4.wav` | 8.51 | Diante da gravidade do quadro e da ineficácia dos tratamentos conservadores, houve indicação médica para a realização de cirurgia. |
| OFF 5 | `14d4ec4a.wav` | 10.23 | Para o procedimento, o médico assistente solicitou materiais específicos, entre eles lâminas debridadoras e microdebridadoras nasais e brocas diamantadas. |
| OFF 6 | `38121e81.wav` | 12.95 | A empresa alegou que os materiais eram dispensáveis e poderiam ser substituídos por instrumentos cirúrgicos convencionais. Uma junta médica também se manifestou pela negativa de cobertura dos itens. |

### Atribuição do B5 de 03/12

Lívia apresenta e Leonardo lê a reportagem de abertura na Esmarn. Preservar os dias 3 e 4 de dezembro, a abertura às oito horas e a relação de 29 secretarias unificadas entre 54. Corrigir a grafia de “secretárias” para “secretarias” ao se referir às unidades. O B13 da mesma pasta trata do segundo dia e da Carta de Natal, em 04/12. Não fundir os boletins nem antecipar o conteúdo do segundo dia.

### B5 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 78.42 segundos de locução bruta. A transcrição recuperou os dias 3 e 4 de dezembro, 29 de 54 secretarias e o início às oito horas. Conferir por escuta Esmarn, a expressão “solenidade de abertura”, o nome do desembargador Ibanez Monteiro e a frase sobre qualificação profissional. O reconhecimento automático divergiu nesses trechos. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `cb5a07f5.wav` | 5.63 | Esmarn recebe o primeiro encontro dos chefes das secretarias judiciárias unificadas. |
| OFF 1 | `c1cfc19b.wav` | 15.47 | A Escola de Magistratura do Rio Grande do Norte sedia, nesta quinta e sexta-feira, três e quatro de dezembro, o primeiro encontro dos chefes das secretarias judiciárias unificadas do Poder Judiciário potiguar. |
| OFF 2 | `02c36e2e.wav` | 10.31 | O Tribunal de Justiça do Rio Grande do Norte promove o evento por meio do Núcleo Permanente de Apoio às Secretarias Judiciárias Unificadas. |
| OFF 3 | `78118372.wav` | 16.99 | A iniciativa busca integrar as unidades judiciárias, incentivar a troca de experiências, valorizar boas práticas e construir, de forma coletiva, propostas para aperfeiçoar as atividades das secretarias judiciárias unificadas. |
| OFF 4 | `28d4bdce.wav` | 12.67 | Das cinquenta e quatro secretarias existentes no estado, vinte e nove são unificadas. Neste primeiro dia, a programação começou às oito horas, com a solenidade de abertura. |
| OFF 5 | `8595b703.wav` | 17.35 | O presidente do Tribunal de Justiça do Rio Grande do Norte, desembargador Ibanez Monteiro, participou da abertura. O magistrado destacou que a qualificação profissional é uma necessidade dos servidores e uma obrigação institucional. |

### Atribuição do B6 de 03/12

Leonardo apresenta e Samuel lê a reportagem. O laudo estimou os reparos em R$ 10.808,08. O roteiro não identifica esse valor como quantia fixada na condenação. Manter a distinção e atribuir ao banco a contestação da inspeção sensorial. Grafar contravergas em uma palavra.

### B6 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 88.01 segundos de locução bruta. O reconhecimento automático recuperou a rejeição do argumento do banco, mas divergiu do valor do orçamento no OFF 5 e na alternativa `3b720c39.wav` (Samuel, 8,91 s). A segunda transcrição registrou R$ 10.888,08. Confirmar por escuta a estimativa de R$ 10.808,08 e usar apenas uma versão correta. Conferir também a expressão “vergas e contravergas”. Texto da alternativa — Segundo a planilha da perita, a estimativa para reparar todos os danos foi de dez mil, oitocentos e oito reais e oito centavos. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `0a88dc56.wav` | 6.35 | Banco é condenado por vícios construtivos em imóvel financiado por programa social. |
| OFF 1 | `683ab23d.wav` | 14.31 | Uma instituição financeira foi condenada depois que o imóvel adquirido pela autora da ação apresentou vícios construtivos. A compra foi feita por meio de um programa social financiado pelo banco réu. |
| OFF 2 | `137298d8.wav` | 16.75 | Segundo a sentença, as falhas incluem rachaduras, infiltrações, mofo, fissuras na parede das janelas e ausência de vergas e contravergas em portas e janelas. Os problemas foram identificados depois que a autora começou a morar no local. |
| OFF 3 | `df1cff5a.wav` | 16.47 | Consta nos autos que os vícios decorrem do descumprimento das especificações mínimas previstas em portarias do Ministério das Cidades e de violações de normas técnicas de engenharia. Uma perícia confirmou os problemas no imóvel. |
| OFF 4 | `25dd91b6.wav` | 12.59 | O juiz destacou que uma profissional habilitada em engenharia civil elaborou o laudo após vistoriar o local e analisar a documentação, seguindo as normas técnicas aplicáveis. |
| OFF 5 | `f322d8b2.wav` | 11.03 | A perita também elaborou uma planilha orçamentária. Ela estimou o custo da reparação integral dos danos em dez mil oitocentos e oito reais e oito centavos. |
| OFF 6 | `faca979c.wav` | 10.51 | Na contestação, o banco argumentou que o laudo apresenta inconsistências técnicas por se tratar de inspeção sensorial. O argumento não foi aceito. |

### Atribuição do B7 de 03/12

Samuel apresenta e Lívia lê a reportagem. A decisão prevê a devolução da corrida de R$ 32,50 e o pagamento de R$ 3 mil por danos morais, com correção pela Selic. Distinguir a ausência de reembolso na resposta inicial da empresa da restituição determinada pela Justiça. Manter a origem em Candelária e o destino no Barro Vermelho.

### B7 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 85.53 segundos de locução bruta. O reconhecimento automático recuperou a data de 28 de junho, o horário de 2h59, os dois bairros, R$ 32,50 pela viagem e R$ 3 mil por danos morais. Registrou “Celí” para Selic no OFF 2 e divergiu na expressão “extrato anexado aos autos” no OFF 4. Conferir esses trechos por escuta. A resposta inicial da empresa aparece no OFF 6. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `279d63a2.wav` | 8.39 | Passageiro que precisou empurrar carro de aplicativo após o veículo ficar sem combustível em Natal será indenizado. |
| OFF 1 | `0ed6bbf8.wav` | 15.83 | Uma plataforma de transporte de passageiros foi condenada a indenizar um cliente após o carro em que ele estava ficar sem combustível no meio do trajeto. O homem desceu do carro e ajudou o motorista a empurrar o veículo até um posto de abastecimento. |
| OFF 2 | `63b72be1.wav` | 10.59 | A plataforma terá que devolver ao passageiro o valor pago pela corrida. Também terá que pagar três mil reais por danos morais, com correção monetária pela taxa Selic. |
| OFF 3 | `25d62829.wav` | 13.95 | Segundo os autos, na madrugada de vinte e oito de junho deste ano, por volta das duas horas e cinquenta e nove minutos, o passageiro solicitou uma corrida na categoria premium, por trinta e dois reais e cinquenta centavos. |
| OFF 4 | `bad24d05.wav` | 15.23 | A viagem começou no bairro de Candelária e tinha como destino o Barro Vermelho, na zona leste de Natal. Apesar da parada por falta de combustível, o passageiro foi cobrado pelo valor integral da corrida, conforme o extrato anexado aos autos. |
| OFF 5 | `3ddc6b4b.wav` | 12.15 | Ainda naquela madrugada, o cliente entrou em contato com a plataforma para relatar o ocorrido e fazer uma reclamação formal. Ele pediu o reembolso do valor pago e a reparação pelo transtorno. |
| OFF 6 | `01d6aa63.wav` | 9.39 | Em resposta, a empresa se limitou a informar que iria alertar o motorista, sem providenciar qualquer restituição financeira ou solução concreta. |

### Atribuição do B8 de 03/12

Lívia apresenta e Leonardo lê a reportagem sobre Lagoa Nova. Distinguir a indenização pelo barulho da negativa do pedido pelas rachaduras. O perito constatou danos e necessidade de reparos, mas afastou a relação causal com o parque eólico. Preservar a diferença entre o tempo de moradia da família, a idade de construção e a idade aparente do imóvel.

### B8 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 97.37 segundos de locução bruta. A transcrição recuperou a negativa por falta de provas, a distância de aproximadamente 200 metros, os números 40 e 50 e a exclusão da relação entre os danos e o parque. Conferir por escuta “energia eólica”, “idade aparente”, “reparos imediatos” e “deterioração natural”, pois o reconhecimento divergiu nesses pontos. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `7804a411.wav` | 7.59 | Empresa de energia eólica terá que indenizar morador por barulho de aerogeradores no interior do Rio Grande do Norte. |
| OFF 1 | `04606c7c.wav` | 16.19 | Uma empresa de geração de energia renovável terá que indenizar um morador da zona rural de Lagoa Nova. O ruído contínuo dos aerogeradores instalados perto da casa dele prejudica o sossego e a qualidade de vida do morador. |
| OFF 2 | `6076ad9d.wav` | 11.99 | Já o pedido de indenização pelas fissuras e rachaduras que surgiram na residência após o início do funcionamento dos equipamentos foi negado por falta de provas. |
| OFF 3 | `fa893953.wav` | 16.55 | Segundo os autos, o autor da ação é dono de um sítio em Lagoa Nova, onde vive com a família há mais de quarenta anos. Várias torres eólicas foram construídas nos terrenos vizinhos. Uma delas fica a cerca de duzentos metros da casa. |
| OFF 4 | `cbc596d7.wav` | 13.15 | O morador relatou que os danos na estrutura da casa apareceram depois que a empresa começou a atuar nos terrenos próximos. Ele citou trincas, fissuras e rachões em vários cômodos. |
| OFF 5 | `7cf21933.wav` | 11.15 | A perícia constatou que a casa foi construída há cerca de quarenta anos, tem idade aparente estimada em cinquenta anos e não possui projeto estrutural. |
| OFF 6 | `b75a2620.wav` | 20.75 | O perito identificou trincas e rachaduras em áreas internas e externas da residência e apontou a necessidade de reparos imediatos. Mas descartou a relação entre os danos e o parque eólico. Ele atribuiu os problemas estruturais à deterioração natural da construção e à ação do tempo. |

### Atribuição do B9 de 03/12

Leonardo apresenta e Samuel lê a reportagem. A chamada se restringe à decisão de desbloqueio no caso concreto, pois o artigo 833 do Código de Processo Civil admite exceções. Preservar a origem dos valores, R$ 1.409 de salário e R$ 1.818,16 de seguro-desemprego, e a ausência de demonstração de fraude ou abuso.

### B9 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 78.14 segundos de locução bruta. A transcrição identificou o artigo 833, mas registrou 149 e 188 no lugar de 1.409 e 1.818. O problema se repetiu nas alternativas de Samuel `4581f311.wav` (5,31 s) e `d2bda0ba.wav` (7,27 s). Conferir por escuta o OFF 2 e a dupla alternativa. Exigir correspondência com R$ 1.409 de salário e R$ 1.818,16 de seguro-desemprego. Verificar também a ressalva legal no OFF 4. Texto alternativo — Segundo o recurso, o valor do salário era de mil quatrocentos e nove reais. O outro valor vinha do seguro-desemprego. Era de mil oitocentos e dezoito reais e dezesseis centavos. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `34e96c9b.wav` | 8.63 | Justiça determina o desbloqueio de valores de salário e seguro-desemprego destinados ao sustento de duas mulheres. |
| OFF 1 | `c5fec455.wav` | 16.71 | A segunda Câmara Cível do Tribunal de Justiça do Rio Grande do Norte reformou uma sentença da segunda Vara da Comarca de Touros. O colegiado determinou a retirada do bloqueio judicial de valores nas contas bancárias de duas executadas. |
| OFF 2 | `26a015ae.wav` | 14.03 | No recurso, as duas mulheres alegaram que mil quatrocentos e nove reais eram provenientes de salário. Já a quantia de mil oitocentos e dezoito reais e dezesseis centavos vinha do seguro-desemprego. |
| OFF 3 | `341b270c.wav` | 7.11 | As duas quantias eram destinadas à subsistência. O colegiado acolheu o argumento das recorrentes. |
| OFF 4 | `03e08dbb.wav` | 15.75 | Segundo a decisão, o artigo oitocentos e trinta e três do Código de Processo Civil protege da penhora os salários e outras verbas destinadas ao sustento do devedor e de sua família, ressalvadas as exceções previstas em lei. |
| OFF 5 | `b25eaf2c.wav` | 15.91 | A relatoria destacou que os recursos servem para custear necessidades básicas. A natureza alimentar das verbas, os baixos valores bloqueados e a ausência de demonstração de fraude ou abuso justificam a retirada da penhora. |

### Atribuição do B10 de 03/12

Samuel apresenta e Lívia lê a reportagem. A plataforma voltou a qualificar a conta antes da sentença. Não atribuir ao juízo uma ordem de reativação nem tratar a alegação de conteúdo não original como fato comprovado. A condenação mencionada é de R$ 3 mil por danos morais.

### Atribuição do B11 de 03/12

Lívia apresenta e Leonardo lê o comunicado da Segunda Câmara Cível. A sessão de 8 de dezembro foi cancelada. Os processos passaram para 15 de dezembro às oito horas. Manter as datas completas no arquivo histórico.

### B11 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 32.33 segundos de locução bruta. A transcrição recuperou o cancelamento de 8 de dezembro e a transferência para 15 de dezembro às oito horas. Conferir por escuta a pronúncia de Berenice Capuxú, Câmara Cível, sessão híbrida e a ordem das palavras no último OFF. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `b589861c.wav` | 7.47 | Segunda Câmara Cível do Tribunal de Justiça do Rio Grande do Norte cancela sessão ordinária do dia oito de dezembro. |
| OFF 1 | `bf8b197a.wav` | 16.07 | A presidente da Segunda Câmara Cível do Tribunal de Justiça do Rio Grande do Norte, desembargadora Berenice Capuxú, informa que não será realizada a sessão ordinária híbrida marcada para terça-feira, oito de dezembro. |
| OFF 2 | `cba9c92e.wav` | 8.79 | Os processos da pauta serão julgados na sessão ordinária híbrida do dia quinze de dezembro, terça-feira, às oito horas. |

### B10 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 89.09 segundos de locução bruta. O reconhecimento recuperou os R$ 3 mil e divergiu no ano dos OFFs 2 e 4. As alternativas de Lívia `9d0c8710.wav` (13,07 s) e `1397c919.wav` (12,59 s) recuperaram “11 de junho deste ano” e “4 de agosto do mesmo ano”. Usar referências relativas somente no contexto da edição de dezembro de 2026. Conferir por escuta “conteúdo não original”, o nome da juíza, a perda do objeto do pedido de reativação e a responsabilidade pela prova. Não somar versões. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `a2791305.wav` | 7.47 | Justiça condena rede social a indenizar criadora de conteúdo após exclusão de programa de remuneração. |
| OFF 1 | `16ce6bbd.wav` | 11.03 | O terceiro Juizado Especial Cível e Criminal da Comarca de Mossoró condenou uma plataforma de rede social a pagar três mil reais por danos morais a uma criadora de conteúdo. |
| OFF 2 | `794bc6b6.wav` | 14.03 | A criadora participava de um programa da plataforma que remunerava a produção de vídeos. Em onze de junho de dois mil e vinte e seis, ela foi excluída do programa sob a alegação de que teria publicado conteúdo não original. |
| OFF 3 | `fb3d3be7.wav` | 9.23 | A plataforma não informou quais vídeos teriam motivado a medida, nem apresentou uma análise técnica que comprovasse a suposta irregularidade. |
| OFF 4 | `49ba6bcb.wav` | 13.35 | A conta voltou a ser qualificada para o programa em quatro de agosto de dois mil e vinte e seis. Como a situação foi regularizada antes da sentença, a Justiça considerou que o pedido de reativação perdeu o objeto. |
| OFF 5 | `fabf3c88.wav` | 16.15 | Permaneceram em análise os pedidos relacionados aos prejuízos financeiros e aos danos morais. A juíza Welma Maria Ferreira de Menezes aplicou o Código de Processo Civil, segundo o qual cada parte deve apresentar as provas que sustentam suas alegações. |
| OFF 6 | `60f9089f.wav` | 17.83 | Na prática, cabia à plataforma demonstrar o fato que teria justificado a retirada da criadora do programa de remuneração. A magistrada destacou que a plataforma tem liberdade para estabelecer critérios de participação e excluir usuários que efetivamente descumpram as regras. |

### Atribuição do B12 de 03/12

Leonardo apresenta e Samuel lê a reportagem. O B12 acompanha a homenagem na retirada dos kits em 04/12. Os B3 e B4 da pasta de 04/12 cobrem a corrida de 05/12 e seu encerramento. Manter os três registros separados. O prazo de retirada já passou, por isso identificar a data e preservar esta edição como arquivo histórico.

### Atribuição do B13 de 03/12

Samuel apresenta e Lívia lê o relato do segundo dia de encontro na Esmarn em 04/12. O B5 cobre a abertura. Manter a data da pasta como chave de produção e distinguir a elaboração da Carta de Natal de sua aprovação, que o roteiro não confirma.

### B12 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 76.53 segundos de locução bruta. A transcrição recuperou 60 homenageados, a retirada até 17h de 04/12 e a corrida às 6h de 05/12, com cerca de 700 participantes. Conferir por escuta bóton, Leonardo Barbosa, ano de 2026 e QR Code. O prazo é histórico. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `e36f5cca.wav` | 8.9 | Servidores que participaram de todas as edições do Circuito Tê Jota Erre Ene são homenageados durante a entrega de kits. |
| OFF 1 | `fcf001b7.wav` | 10.15 | Para marcar os cinco anos do circuito, sessenta pessoas receberam um bóton comemorativo por terem participado de todas as edições da corrida. |
| OFF 2 | `4dee1ca6.wav` | 10.63 | A entrega dos bótons acontece nesta sexta-feira, quatro de dezembro, durante a retirada dos kits na sede do Tribunal de Justiça do Rio Grande do Norte. |
| OFF 3 | `b1a5da6a.wav` | 14.03 | A corrida acontece neste sábado, cinco de dezembro, às seis horas da manhã. A programação vai reunir cerca de setecentos participantes e incentivar a prática esportiva, a saúde e a qualidade de vida. |
| OFF 4 | `5d53ccca.wav` | 14.43 | Participante assíduo do circuito, o colaborador Leonardo Barbosa foi um dos homenageados. Ele destacou o novo percurso da edição de dois mil e vinte e seis e elogiou a evolução do evento ao longo dos anos. |
| OFF 5 | `07d4abaa.wav` | 18.39 | Os participantes têm até as dezessete horas desta sexta-feira, quatro de dezembro, para retirar os kits na sede do tribunal. Para receber o material, é preciso apresentar um documento oficial com foto ou o código quê erre do comprovante de inscrição na corrida. |

### B13 de 03/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 69.67 segundos de locução bruta. A transcrição recuperou 04/12 e a elaboração da Carta de Natal. Conferir por escuta o nome do núcleo e as áreas das mesas-redondas. Na conferência conjunta de B1 a B13 de 03/12, 81 IDs principais distintos corresponderam aos textos de entrada, perfis e durações no VoiceStudio. Somam 1.040,08 segundos sem alternativas, trilhas ou vinhetas. Nenhum desses registros equivale a aprovação de master. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `2253edb5.wav` | 9.47 | Chefes de secretarias judiciárias elaboram a Carta de Natal no segundo dia de encontro do Tribunal de Justiça do Rio Grande do Norte. |
| OFF 1 | `a761b68a.wav` | 15.19 | O segundo dia do primeiro encontro dos chefes das secretarias judiciárias unificadas do Poder Judiciário potiguar foi marcado pela troca de experiências e pela construção coletiva de propostas para aprimorar os serviços judiciários. |
| OFF 2 | `3bf38b1d.wav` | 15.83 | A programação termina nesta sexta-feira, quatro de dezembro, na Escola da Magistratura do Rio Grande do Norte. O evento é promovido pelo Núcleo Permanente de Apoio às Secretarias Judiciárias Unificadas do Tribunal de Justiça do Rio Grande do Norte. |
| OFF 3 | `8a986483.wav` | 10.51 | As atividades começaram com o acolhimento dos participantes e a apresentação da dinâmica de elaboração da Carta de Natal das Secretarias Judiciárias Unificadas. |
| OFF 4 | `08f5a52e.wav` | 18.67 | Em seguida, os chefes participaram de mesas-redondas simultâneas, organizadas por áreas de atuação. Os temas foram atendimento e gestão administrativa, análise processual, cumprimento e certificação de prazos. Os grupos discutiram experiências e questões ligadas às rotinas de cada setor. |

### Atribuição do B1 de 04/12

Lívia apresenta e Leonardo lê a reportagem sobre o Tribunal do Júri. O aumento de 47 para 71 é de 51,1% com uma casa decimal. Foram julgados 71 dos 78 processos, cerca de 91%. Os quatro resultados listados somam 82% do total pautado e as sessões não realizadas representam outros 9%. Os sete processos não julgados já estão nesses 9%. A discriminação é parcial. Não atribuir os nove pontos restantes a uma categoria sem fonte. Gravar os resultados em bloco separado.

### B1 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 86.36 segundos de locução bruta. A transcrição do OFF 1 indicou 2006 em lugar de 2026. Leonardo gravou `2c132054.wav` para o OFF 1 e a dupla `15db0f3f.wav` e `1460a643.wav` para o OFF 2. O reconhecimento das alternativas recuperou 24 julgamentos a mais, 51,1%, 71 de 78 e 91%. Conferir por escuta o início da primeira alternativa, a comparação anual, o nome do juiz e a discriminação parcial dos resultados. Usar “deste ano” apenas no contexto de dezembro de 2026. Textos alternativos — Em novembro deste ano, o Tribunal de Justiça do Rio Grande do Norte realizou setenta e uma sessões do júri. Em novembro do ano passado, foram quarenta e sete. O número de julgamentos aumentou em vinte e quatro. A alta foi de cinquenta e um vírgula um por cento. A pauta incluía setenta e oito processos. A Justiça julgou setenta e um deles. Isso corresponde a noventa e um por cento do total. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `c2822d59.wav` | 7.23 | Tribunal do Júri registra aumento de cinquenta e um por cento nos julgamentos de novembro no Rio Grande do Norte. |
| OFF 1 | `0372cd56.wav` | 13.51 | Em novembro de dois mil e vinte e seis, o Tribunal de Justiça do Rio Grande do Norte realizou setenta e uma sessões do Tribunal do Júri, contra quarenta e sete no mesmo mês do ano anterior. |
| OFF 2 | `adc9cd52.wav` | 14.35 | Foram vinte e quatro julgamentos a mais, um aumento de cinquenta e um vírgula um por cento. Dos setenta e oito processos pautados, setenta e um foram julgados, o equivalente a noventa e um por cento. |
| OFF 3 | `fe497bff.wav` | 16.27 | Segundo o juiz da Corregedoria e coordenador do Grupo de Trabalho dos Júris, Felipe Barros, o resultado reflete o esforço conjunto de magistrados, servidores, Ministério Público, advocacia, Defensoria Pública e jurados. |
| OFF 4 | `b6c447be.wav` | 12.91 | O magistrado destacou a contribuição do grupo para ampliar a capacidade de julgamento. A equipe realizou vinte e sete sessões, cerca de trinta e oito por cento dos júris do mês. |
| OFF 5 | `175c3b17.wav` | 17.06 | Entre os resultados divulgados, quarenta e sete por cento do total de processos pautados terminaram em condenação e vinte e sete por cento em absolvição. Houve desclassificação em cinco por cento e resultado misto em três por cento. |
| OFF 6 | `30480d02.wav` | 5.03 | Do total de sessões previstas, nove por cento não foram realizadas. |

### Atribuição do B2 de 04/12

Leonardo apresenta e Samuel lê a reportagem sobre a pesquisa do Conselho Nacional de Justiça. Preservar o prazo de 21 de dezembro de 2026 e o alcance do estudo sobre quem exerce ou exerceu a magistratura. Manter a identificação do Departamento de Pesquisas Judiciárias.

### B2 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 84.58 segundos de locução bruta. A transcrição divergiu na abertura, no ano e na descrição do público. Conferir as versões originais e as alternativas `a5a4e894.wav` (cabeça), `7bac08d7.wav` (OFF 1) e `878ec794.wav` (OFF 2). Na alternativa, o reconhecimento recuperou o dia 21 de dezembro e a inclusão de quem deixou a função, mas ainda divergiu no nome do Conselho Nacional de Justiça e em “sociodemográfico”. Usar “deste ano” somente na edição de dezembro de 2026. Textos alternativos — Conselho Nacional de Justiça pesquisa o perfil de magistradas e magistrados brasileiros. Magistrados de todo o país estão convidados a participar da nova edição da pesquisa de perfil sociodemográfico. O prazo para responder vai até o dia vinte e um de dezembro deste ano. O estudo inclui tanto quem atua na magistratura brasileira quanto quem já deixou a função. A pesquisa investiga características demográficas, sociais, acadêmicas e profissionais, além das condições de trabalho e de saúde. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `0acdb74f.wav` | 7.19 | Conselho Nacional de Justiça promove pesquisa sobre o perfil sociodemográfico de magistrados. |
| OFF 1 | `a2c75f18.wav` | 15.95 | Magistrados de todo o país estão convidados a participar da nova edição da Pesquisa de Perfil Sociodemográfico das Magistradas e Magistrados. O prazo para responder termina em vinte e um de dezembro de dois mil e vinte e seis. |
| OFF 2 | `49ae3697.wav` | 14.75 | O levantamento busca conhecer as características demográficas, sociais, acadêmicas e profissionais de quem exerce ou exerceu a magistratura no Brasil. Também investiga as condições de trabalho e de saúde. |
| OFF 3 | `f71c6676.wav` | 12.55 | Conduzida pelo Departamento de Pesquisas Judiciárias do Conselho Nacional de Justiça, a pesquisa dá continuidade aos estudos sobre a composição da magistratura brasileira. |
| OFF 4 | `8487857f.wav` | 18.07 | Os resultados vão orientar o planejamento estratégico do Poder Judiciário e a formulação de políticas judiciárias voltadas à igualdade de gênero, à equidade racial, à acessibilidade, ao aperfeiçoamento da gestão e à saúde de magistradas e magistrados. |
| OFF 5 | `0c29d4f2.wav` | 16.07 | O questionário inclui perguntas sobre formação acadêmica, tempo de carreira, formas de ingresso na magistratura, alcance das políticas de ações afirmativas, experiências profissionais anteriores e progressão na carreira. |

### Atribuição do B3 de 04/12

Samuel apresenta e Lívia lê a reportagem sobre a quinta edição do Circuito. O roteiro de 04/12 situa a prova em 05/12 e informa 700 inscritos. Manter a atribuição ao desembargador Saraiva Sobrinho. As tomadas anteriores sobre kits pertencem ao B12 de 03/12.

### Atribuição do B4 de 04/12

Lívia apresenta e Leonardo lê a reportagem sobre o encerramento. O roteiro fala em 700 corredores e distingue medalhas para concluintes de troféus para os primeiros de cada categoria. A chamada enfatiza a premiação descrita no corpo da nota, que não reproduz depoimentos sobre a organização.

### B3 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 65.03 segundos de locução bruta. Foram reconhecidos 700 inscritos e 5 de dezembro. Conferir Saraiva Sobrinho e a sigla TJRN. A alternativa de Lívia para o OFF 1, `ef231926.wav` (10,35 s), retoma o nome completo da instituição já lido na abertura sem repetir a sigla. Texto alternativo — Neste ano, o circuito chegou à quinta edição. A iniciativa incentiva a saúde, a qualidade de vida e a integração entre magistrados, servidores e o público externo. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `dd79f7e3.wav` | 9.83 | Corrida do Tribunal de Justiça do Rio Grande do Norte chega à quinta edição e incentiva a integração e a saúde de magistrados e servidores. |
| OFF 1 | `cef60c6d.wav` | 12.27 | O Circuito Tê Jota Erre Ene chegou à quinta edição em dois mil e vinte e seis. A iniciativa incentiva a saúde, a qualidade de vida e a integração entre magistrados, servidores e o público externo. |
| OFF 2 | `b5edf89e.wav` | 15.99 | Com setecentos inscritos, a corrida aconteceu na manhã de sábado, cinco de dezembro. A adesão do público reforçou a proposta de promover atividades físicas fora do ambiente de trabalho. O encontro esportivo também foi um momento de confraternização. |
| OFF 3 | `77ba8037.wav` | 18.71 | O ouvidor-geral do Tribunal de Justiça, desembargador Saraiva Sobrinho, acompanha o evento desde a primeira edição. Para ele, a continuidade da iniciativa demonstra a importância de estimular a prática de exercícios físicos e fortalecer os laços entre os integrantes do Judiciário potiguar. |
| OFF 4 | `24168107.wav` | 8.23 | O magistrado destacou que, além dos benefícios para a saúde física, a corrida proporciona momentos de convivência e integração. |

### B4 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 65.50 segundos de locução bruta. A transcrição recuperou os 700 corredores, as medalhas dos concluintes e os troféus dos primeiros colocados. A alternativa de Lívia para a abertura, `bcb96280.wav` (7,79 s), usa o nome do tribunal por extenso. Conferir a identificação da instituição e as modalidades por escuta. Texto alternativo — Corredores comemoram resultados na premiação da quinta edição do circuito do Tribunal de Justiça do Rio Grande do Norte. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `9abe6626.wav` | 6.11 | Participantes celebram conquistas na premiação da quinta edição do Circuito Tê Jota Erre Ene. |
| OFF 1 | `445c22e8.wav` | 16.02 | A confraternização e a festa no pódio marcaram o encerramento da quinta edição do circuito do Tribunal de Justiça do Rio Grande do Norte. A prova reuniu setecentos corredores, entre servidores e pessoas da comunidade. |
| OFF 2 | `b7483726.wav` | 16.19 | Assim como no ano passado, o pódio foi instalado no pátio interno da sede do Poder Judiciário. Todos os participantes que concluíram a prova receberam medalhas. Os primeiros colocados de cada categoria ganharam troféus. |
| OFF 3 | `4781767c.wav` | 15.35 | A competição teve categorias para servidores e magistrados do tribunal, ativos ou aposentados, familiares e a comunidade em geral. Para as pessoas com deficiência, houve as modalidades cadeirante e andante. |
| OFF 4 | `0d4bba8c.wav` | 11.83 | A programação teve como objetivo incentivar a prática de atividades físicas e promover a integração entre magistrados, servidores, familiares e a comunidade. |

### Atribuição do B5 de 04/12

Leonardo apresenta e Samuel lê a reportagem. Distinguir R$ 2 mil de danos morais e R$ 219,80 de restituição. Atribuir à autora os relatos sobre o atendimento e as justificativas dos funcionários. Se o corpo do Google Docs vier vazio, conferir o conteúdo de cada aba e os elementos de texto dos parágrafos antes de classificar o roteiro como ausente.

### B5 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 92.69 segundos de locução bruta. A transcrição recuperou os dois mil reais e os componentes da restituição. Conferir o valor integral, o nome do juizado, São José de Mipibu e a data de junho de 2025. No OFF 3 o reconhecimento apontou 2020 e na alternativa `1a62738b.wav` de Samuel (14,11 s) registrou julho. Não escolher versão sem escuta. A referência relativa vale apenas para a edição de 2026. Texto alternativo — A consumidora contou que, em junho do ano passado, ela e o marido falaram com o estabelecimento por aplicativo de mensagens. A atendente foi receptiva e explicou a programação e os detalhes do pacote. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `f33ebb01.wav` | 7.63 | Espaço de eventos e lazer vai indenizar casal por falha no serviço durante jantar de Dia dos Namorados. |
| OFF 1 | `c7531292.wav` | 13.67 | O nono Juizado Especial Cível da Comarca de Natal condenou um espaço de lazer e eventos localizado em São José de Mipibu por falha na prestação do serviço durante um jantar de Dia dos Namorados. |
| OFF 2 | `47320ebe.wav` | 13.23 | A Justiça determinou o pagamento de dois mil reais por danos morais. O estabelecimento também terá de devolver ao casal os duzentos e dezenove reais e oitenta centavos pagos pelo pacote. |
| OFF 3 | `c3146ad4.wav` | 16.67 | Segundo o relato da consumidora, em junho de dois mil e vinte e cinco, ela e o marido entraram em contato com o estabelecimento por aplicativo de mensagens. A atendente recebeu bem o casal e informou a programação e os detalhes do serviço. |
| OFF 4 | `5b6db180.wav` | 12.07 | A consumidora escolheu um pacote mais caro que as outras opções oferecidas pelo estabelecimento. O serviço incluía música ao vivo, entrada, prato principal e sobremesa. |
| OFF 5 | `e903830a.wav` | 14.07 | A autora da ação alegou que nenhuma das promessas foi cumprida. Segundo ela, os itens do cardápio anunciado não foram servidos, não havia bebidas disponíveis e o casal ficou sem atendimento efetivo. |
| OFF 6 | `063f6138.wav` | 15.35 | Ainda segundo a consumidora, os próprios funcionários apontaram a ausência da cozinheira e a falta de insumos como causas do problema. A gerente precisou ajudar na cozinha para tentar suprir a falta da profissional. |

### Atribuição do B6 de 04/12

Samuel apresenta e Lívia lê a reportagem. O valor de R$ 2.315.558,49 é a proposta inicial, igual ao orçamento estimado. A empresa foi convocada em 22 de setembro e tinha até as nove horas do dia seguinte para apresentar documentos. Distinguir os pedidos da empresa da conclusão da sentença, que não reconheceu ilegalidade comprovada.

### B6 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 99.44 segundos de locução bruta. A transcrição recuperou dez concorrentes, a última posição, 22 de setembro e o prazo das nove horas do dia seguinte. A leitura do preço no OFF 3 divergiu no reconhecimento. A alternativa de Lívia `c0a3a6d0.wav` (7,47 s) recuperou os componentes numéricos com grafia irregular. Verificar por escuta os R$ 2.315.558,49, a negativa do pedido e as alegações sobre a convocação. Escolher somente uma leitura do preço. Texto alternativo — A empresa propôs dois milhões trezentos e quinze mil quinhentos e cinquenta e oito reais e quarenta e nove centavos. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `25ae10ea.wav` | 6.23 | Justiça nega pedido de empresa para reabrir prazo em licitação da Prefeitura de Natal. |
| OFF 1 | `93bcfdde.wav` | 17.47 | A segunda Vara da Fazenda Pública da Comarca de Natal negou o pedido de uma empresa que tentava reverter sua inabilitação em uma licitação da prefeitura para contratar serviços de pavimentação. A sentença concluiu que não houve comprovação de ilegalidade no procedimento. |
| OFF 2 | `3c77f360.wav` | 13.79 | Segundo os autos, dez empresas participaram da concorrência eletrônica pelo Portal de Compras do Município. A autora não apresentou lances e manteve a proposta inicial, igual ao orçamento estimado pela prefeitura. |
| OFF 3 | `4baef156.wav` | 8.07 | O valor da proposta foi de dois milhões, trezentos e quinze mil, quinhentos e cinquenta e oito reais e quarenta e nove centavos. |
| OFF 4 | `d94cc379.wav` | 12.87 | A empresa ficou em décimo e último lugar. Após a inabilitação das concorrentes anteriores, recebeu a convocação em vinte e dois de setembro para entregar os documentos até as nove horas do dia seguinte. |
| OFF 5 | `3d771209.wav` | 12.47 | Como não cumpriu o prazo, a empresa foi inabilitada e o item foi declarado fracassado. A autora contestou a convocação. Alegou que não recebeu aviso prévio por e-mail e que o prazo foi insuficiente. |
| OFF 6 | `f8329d7b.wav` | 14.39 | A empresa também afirmou que o pedido de prorrogação não foi analisado e que não teve oportunidade de recorrer. Por isso, entrou com um mandado de segurança para anular a convocação, a inabilitação e a homologação do resultado. |
| OFF 7 | `55f31f5f.wav` | 14.15 | A autora pediu a reabertura do prazo para enviar os documentos, com aviso prévio por chat e e-mail. Pediu ainda que o município fosse impedido de realizar nova licitação ou contratar o serviço até o julgamento final da ação. |

### Atribuição do B7 de 04/12

Lívia apresenta e Leonardo lê a reportagem. O roteiro cita o artigo 147, mas descreve a perseguição reiterada, tipificada no artigo 147-A. Sem o inteiro teor da sentença, a versão de trabalho preserva a descrição do crime e omite a numeração. Conferir o aumento de seis para nove meses e de dez para quinze dias-multa. A indenização de R$ 5 mil por danos morais é separada da pena.

### B7 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 96.48 segundos de locução bruta. O reconhecimento automático recuperou a indenização de cinco mil reais, os anos de 2022 e 2023 e o aumento de seis para nove meses e de dez para quinze dias-multa. Conferir por escuta o nome do juizado no OFF 1, a descrição dos bloqueios no OFF 4 e a expressão “aumento de metade” no OFF 7. A transcrição isolada não comprova erro de locução. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `2dd43f22.wav` | 4.19 | Homem é condenado por perseguir a ex-companheira em Parnamirim. |
| OFF 1 | `f6986542.wav` | 15.51 | O Juizado da Violência Doméstica e Familiar contra a Mulher da Comarca de Parnamirim condenou um homem a nove meses de reclusão, inicialmente em regime aberto, pelo crime de perseguição contra a ex-companheira. |
| OFF 2 | `92b3d219.wav` | 6.91 | O condenado também deverá pagar à vítima uma indenização de cinco mil reais por danos morais. |
| OFF 3 | `93e199e5.wav` | 16.39 | Segundo os autos, entre outubro de dois mil e vinte e dois e fevereiro de dois mil e vinte e três, após o fim do relacionamento, o homem passou a perseguir a ex-companheira por meio de mensagens, redes sociais, ligações e cartas. |
| OFF 4 | `5a3d90e1.wav` | 17.43 | A vítima bloqueou diversos perfis e números telefônicos, mas novos contatos continuaram a ser criados. Diante da perturbação constante, ela mudou o número de telefone. Ainda assim, o acusado conseguiu entrar em contato por outros meios. |
| OFF 5 | `e494d282.wav` | 9.55 | Testemunhas reforçaram os relatos da vítima. O próprio réu confirmou o relacionamento e admitiu os fatos descritos na denúncia. |
| OFF 6 | `a12276b8.wav` | 11.99 | O Código Penal considera crime perseguir alguém de forma reiterada, por qualquer meio, quando a conduta invade ou perturba a liberdade ou a privacidade da pessoa. |
| OFF 7 | `08a3300f.wav` | 14.51 | Inicialmente, a pena foi fixada em seis meses de reclusão e dez dias-multa. Com o aumento de metade previsto para o caso, a pena final foi de nove meses de reclusão e quinze dias-multa, em regime aberto. |

### Atribuição do B8 de 04/12

Leonardo apresenta e Samuel lê a reportagem. O total de R$ 200 mil abrange danos morais e materiais. O roteiro apresenta versões distintas sobre o socorro e a união estável. Atribuir cada versão à parte correspondente, sem apresentar a alegação de omissão de socorro como conclusão judicial.

### B8 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 103.72 segundos de locução bruta. A transcrição recuperou o valor total, a RN-177, dezembro de 2023 e o dia 20. Conferir Encanto e Pau dos Ferros, a descrição das lesões e as versões sobre o socorro. A alternativa de Samuel `0e2430fe.wav` (14,15 s) substitui somente o OFF 4 e explicita a autoria da alegação. Comparar por escuta. Texto alternativo — A autora disse que vivia em união estável com a vítima. Para ela, o motorista foi imprudente ao transportar a porta sem segurança. Segundo a autora, o motorista não prestou socorro no local do acidente. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `2c091cf2.wav` | 6.19 | Motorista é condenado a indenizar família de vítima fatal de acidente de trânsito. |
| OFF 1 | `700cd16f.wav` | 13.91 | A primeira Vara da Comarca de Pau dos Ferros condenou um motorista a pagar duzentos mil reais por danos morais e materiais à família de um homem que morreu em decorrência de um acidente de trânsito. |
| OFF 2 | `328b52fa.wav` | 12.99 | Segundo os autos, em dezembro de dois mil e vinte e três, a vítima voltava do trabalho para casa. O homem seguia de Encanto para Pau dos Ferros pela rodovia erre ene cento e setenta e sete. |
| OFF 3 | `43d76af9.wav` | 19.79 | Durante o trajeto, ele foi atingido por uma porta de madeira que se soltou do bagageiro no teto de um carro. A vítima sofreu traumatismo cranioencefálico grave, com edema cerebral difuso e fratura com afundamento frontal por corpo estranho. O homem morreu no dia vinte de dezembro. |
| OFF 4 | `97186464.wav` | 13.79 | A autora da ação afirmou que vivia em união estável com a vítima. Ela acusou o motorista de imprudência por transportar a porta sem a devida segurança e alegou que ele não prestou socorro no local. |
| OFF 5 | `6a6a4e42.wav` | 11.51 | Na defesa, o motorista contestou a união estável. Segundo ele, as provas apresentadas mostravam apenas um namoro e não comprovavam o vínculo alegado pela autora. |
| OFF 6 | `d77241d1.wav` | 13.75 | O réu sustentou que o desprendimento da porta foi imprevisível e inevitável e que não teve relação com a conduta dele. Afirmou ainda que acionou os serviços de emergência para socorrer a vítima. |
| OFF 7 | `30cda054.wav` | 11.79 | O motorista também negou a existência de danos morais indenizáveis e pediu a extinção do processo sem resolução do mérito ou a rejeição de todos os pedidos da autora. |

### Atribuição do B9 de 04/12

Samuel apresenta e Lívia lê a reportagem. A decisão manteve a negativa de suspensão dos efeitos da demissão. Identificar o envio das mensagens como denúncia, sem identificar a aluna. O tribunal não decidiu sobre a autenticidade das capturas de tela nessa etapa.

### Atribuição do B10 de 04/12

Lívia apresenta e Leonardo lê o comunicado do Tribunal Regional Eleitoral. O feriado forense foi transferido de 8 para 7 de dezembro. Manter a referência à Portaria Conjunta PRES/CRE nº 15/2026 e o alcance da suspensão. O B11 identifica o TRT no corpo, apesar da indicação TRE no título do arquivo.

### B9 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 92.21 segundos de locução bruta. O reconhecimento confundiu demissão com admissão no OFF 1. A alternativa de Lívia `2dba4800.wav` (15,23 s) recuperou a demissão e a rejeição do pedido na transcrição. Conferir por escuta a abertura, o OFF 1 e a discussão sobre autenticidade das provas. Texto alternativo — A terceira Câmara Cível do Tribunal de Justiça do Rio Grande do Norte manteve a sentença da Vara Única de Martins. O professor municipal havia pedido, em mandado de segurança, a suspensão dos efeitos da demissão. A Justiça rejeitou o pedido. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `8fc1f17e.wav` | 7.07 | Justiça mantém demissão de professor denunciado por enviar mensagens de cunho sexual a uma aluna. |
| OFF 1 | `ac1e82ff.wav` | 16.87 | A terceira Câmara Cível do Tribunal de Justiça do Rio Grande do Norte manteve uma sentença da Vara Única de Martins. Em mandado de segurança, a Justiça negou o pedido de suspensão dos efeitos do ato administrativo que determinou a demissão de um professor municipal. |
| OFF 2 | `3364072a.wav` | 11.67 | O professor foi denunciado por enviar mensagens de cunho sexual a uma aluna menor de idade. No recurso, ele alegou que havia irregularidades no processo administrativo disciplinar. |
| OFF 3 | `eb06ba9b.wav` | 13.19 | Segundo a defesa, a penalidade foi baseada em capturas de tela de conversas de WhatsApp sem comprovação de autenticidade e sem respeito à cadeia de custódia. Para o recorrente, isso tornaria a prova ilícita. |
| OFF 4 | `c568aece.wav` | 13.31 | O colegiado destacou que a discussão sobre a autenticidade das capturas de tela e uma eventual violação da cadeia de custódia exige uma análise aprofundada das provas, incompatível com essa fase do processo. |
| OFF 5 | `32de9224.wav` | 11.79 | Segundo a decisão, em regra, cabe ao Judiciário verificar a legalidade do processo administrativo disciplinar e o respeito ao devido processo legal, ao contraditório e à ampla defesa. |
| OFF 6 | `1a633e3e.wav` | 18.31 | O Judiciário não pode substituir a administração na avaliação das provas, salvo em caso de ilegalidade ou arbitrariedade manifesta. A decisão também aponta que o histórico funcional favorável e a natureza alimentar da remuneração não bastam para autorizar a reintegração por liminar. |

### B10 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 57.47 segundos de locução bruta. A transcrição recuperou a transferência de 8 para 7 de dezembro. Conferir a Portaria Conjunta PRES/CRE nº 15/2026 por escuta. A locução usa o número e o ano sem as siglas dos órgãos. A alternativa de Leonardo `a334555c.wav` (13,55 s) para o OFF 1 ainda apresentou reconhecimento fragmentado do ano. Texto alternativo — O Dia da Justiça é celebrado em oito de dezembro. Neste ano, o tribunal transferiu o feriado forense para o dia sete, conforme a portaria conjunta número quinze, de dois mil e vinte e seis. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `c03c54b0.wav` | 9.67 | Tribunal Regional Eleitoral do Rio Grande do Norte não terá expediente regular na segunda-feira, sete de dezembro, devido ao feriado do Dia da Justiça. |
| OFF 1 | `9f396530.wav` | 13.51 | O feriado forense do Dia da Justiça, celebrado em oito de dezembro, foi transferido para o dia sete. A mudança está prevista na portaria conjunta número quinze de dois mil e vinte e seis. |
| OFF 2 | `3cb6bdb0.wav` | 9.63 | Com isso, a sede do tribunal e os cartórios eleitorais do estado não estarão abertos para atendimento ao público na segunda-feira. |
| OFF 3 | `f018bfc7.wav` | 15.59 | Nos feriados forenses, não há expediente regular nos órgãos do Poder Judiciário. Há mudanças no funcionamento de tribunais e fóruns, inclusive na contagem dos prazos processuais, conforme as normas aplicáveis. |
| OFF 4 | `8d07e6c2.wav` | 9.07 | O feriado forense não implica, necessariamente, a suspensão das atividades do comércio e dos demais setores da sociedade. |

### Atribuição do B11 de 04/12

Leonardo apresenta e Samuel lê a homenagem a Manassés Campos. Usar Tribunal Regional do Trabalho da 21ª Região, conforme a abertura e o corpo, apesar de TRE no título. A solenidade ocorreu em 3 de dezembro.

### Atribuição do B12 de 04/12

Samuel apresenta e Lívia lê a reportagem sobre o encerramento do curso Aprendendo a Aprender em 2 de dezembro. Preservar o público da iniciativa, a parceria e a atribuição à juíza Marcella Alves de Vilar.

### Atribuição do B13 de 04/12

Lívia apresenta e Leonardo lê os dados do CNJ. A soma de 584.063 concessões e 78.940 negativas corresponde aos 663.003 pedidos analisados. Os percentuais de 88,09% e 11,9% têm precisões diferentes. Distinguir a proporção de respostas em 24 horas da média global de dois dias.

### B11 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 80.62 segundos de locução bruta. O reconhecimento recuperou 3 de dezembro e Eduardo Serrano da Rocha, mas divergiu em Manassés Campos. Conferir por escuta o nome do homenageado, a identificação da região, os nomes dos familiares e Cast 21. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `678baf5f.wav` | 9.23 | Presidente do Tribunal Regional do Trabalho inaugura a Sala Manassés Campos e as salas reformadas das turmas de julgamento. |
| OFF 1 | `b890b5b5.wav` | 17.27 | Na quinta-feira, três de dezembro, o presidente do Tribunal Regional do Trabalho da vigésima primeira região, desembargador Eduardo Serrano da Rocha, inaugurou a Sala Multimídia Manassés Campos e as salas reformadas das turmas de julgamento. |
| OFF 2 | `588c4345.wav` | 12.15 | Magistrados e servidores acompanharam o descerramento das placas. Segundo o presidente, as obras de infraestrutura têm o objetivo de aprimorar os serviços judiciários. |
| OFF 3 | `46a62417.wav` | 13.31 | A solenidade homenageou o servidor Manassés Campos, que idealizou o espaço e foi um dos criadores da TV Justiça. Manassés também era cantor e compositor e faleceu em dois mil e vinte e três. |
| OFF 4 | `fc183208.wav` | 16.71 | A viúva, Ana Lúcia Fernandes Campos, e o filho, Eduardo Luís Fernandes Campos, participaram da cerimônia. Ana Lúcia, que conviveu com Manassés por vinte e seis anos, agradeceu a homenagem e doou discos do artista à biblioteca do tribunal. |
| OFF 5 | `598e5baf.wav` | 11.95 | O antigo estúdio da Coordenadoria de Comunicação Social foi recuperado. O espaço vai receber gravações do Cast vinte e um, entrevistas, reuniões e exibições de filmes. |

### B12 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 89.42 segundos de locução bruta. Conferir por escuta a data de 2 de dezembro, o título do curso, o nome da entidade parceira e Marcella Alves de Vilar. O reconhecimento divergiu em nomes próprios e na data. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `7da8cd1e.wav` | 10.75 | Tribunal Regional do Trabalho participa do encerramento de curso de pré-aprendizagem para adolescentes em cumprimento de medidas socioeducativas. |
| OFF 1 | `a68264ae.wav` | 17.95 | O Tribunal Regional do Trabalho da vigésima primeira região participou na quarta-feira, dois de dezembro, do encerramento do curso de pré-aprendizagem Aprendendo a Aprender. A participação ocorreu por meio do Programa de Combate ao Trabalho Infantil e de Estímulo à Aprendizagem. |
| OFF 2 | `68ea3053.wav` | 17.19 | O curso foi realizado em parceria com o Instituto Estadual de Erradicação do Trabalho Infantil, Proteção e Aprendizagem do Adolescente Trabalhador. A iniciativa atendeu adolescentes e jovens em cumprimento de medidas socioeducativas de internação e semiliberdade. |
| OFF 3 | `4880547f.wav` | 17.79 | Os participantes tiveram aulas de reforço em língua portuguesa e matemática, além de atividades sobre cidadania e inclusão digital. A proposta foi fortalecer a formação dos jovens e ampliar as oportunidades de preparação para o trabalho por meio da aprendizagem profissional. |
| OFF 4 | `ab1cfd06.wav` | 13.15 | O encerramento teve entrega de certificados, lanche coletivo e apresentação musical. A juíza Marcella Alves de Vilar, gestora regional do Programa de Combate ao Trabalho Infantil, representou o tribunal. |
| OFF 5 | `d3bfaf41.wav` | 12.59 | A magistrada destacou a importância de aproximar a Justiça do Trabalho de ações preventivas e de iniciativas que promovam oportunidades para adolescentes em situação de vulnerabilidade social. |

### B13 de 04/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 91.21 segundos de locução bruta. O reconhecimento recuperou 55%, 32%, 87% em 24 horas e a comparação de dois dias com 14 dias em 2020. As contagens e o percentual de concessões ficaram ambíguos. Conferir por escuta 584.063, 663.003, 88,09% e 78.940 antes de liberar. Na conferência conjunta de B1 a B13 de 04/12 foram encontrados 85 IDs principais distintos com perfil, texto de entrada e duração correspondentes ao histórico do VoiceStudio, totalizando 1.104,73 segundos brutos. A contagem exclui alternativas e não indica aprovação. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `9e06f8ad.wav` | 8.15 | Justiça concede mais de quinhentas e oitenta e quatro mil medidas protetivas nos dez primeiros meses de dois mil e vinte e seis. |
| OFF 1 | `7216809d.wav` | 10.79 | Entre janeiro e outubro deste ano, o Poder Judiciário concedeu quinhentas e oitenta e quatro mil e sessenta e três medidas protetivas de urgência. |
| OFF 2 | `4e7879ff.wav` | 13.63 | Segundo o Conselho Nacional de Justiça, foram analisados seiscentos e sessenta e três mil e três pedidos. A Justiça concedeu oitenta e oito vírgula zero nove por cento das solicitações. |
| OFF 3 | `f2d5839d.wav` | 16.23 | Previstas na Lei Maria da Penha, as medidas protegem mulheres em situação de violência doméstica e familiar. Podem incluir o afastamento do agressor do lar e a proibição de se aproximar ou de entrar em contato com a vítima. |
| OFF 4 | `209f573c.wav` | 18.19 | A rapidez na análise dos pedidos é importante diante dos riscos à integridade física e psicológica das vítimas. No mesmo período, a Justiça negou setenta e oito mil novecentos e quarenta pedidos, o equivalente a onze vírgula nove por cento do total. |
| OFF 5 | `2d6844bf.wav` | 16.23 | Segundo o conselho, cinquenta e cinco por cento das solicitações foram analisadas no mesmo dia e outros trinta e dois por cento em até um dia. No total, oitenta e sete por cento receberam resposta em até vinte e quatro horas. |
| OFF 6 | `42cd8fec.wav` | 7.99 | O tempo médio de análise de todos os pedidos foi de dois dias. Em dois mil e vinte, a média era de quatorze dias. |

### Atribuição do B1 de 08/12

Samuel apresenta e Lívia lê a reportagem sobre a decisão de Santa Cruz. Não há áudio na pasta diária nem master de 08/12 na pasta de entrega. O valor de R$ 3.158 corresponde à compra e à restituição integral. O roteiro não informa o valor da indenização por danos morais. Conferir o artigo 18 e o prazo de 30 dias.

### B1 de 08/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 87.85 segundos de locução bruta. A transcrição recuperou o artigo 18, os 30 dias e as três opções do consumidor. No OFF 2 registrou “março de 2.24” e “3.150 e 8 reais”. Conferir por escuta março de 2024 e R$ 3.158. O reconhecimento fragmentado dos números não confirma erro de locução. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `641fda4b.wav` | 8.63 | Fabricante de ar-condicionado deve devolver o valor pago por aparelho defeituoso e indenizar cliente por danos morais. |
| OFF 1 | `fbf53ab7.wav` | 10.99 | A segunda Vara da Comarca de Santa Cruz determinou que uma fabricante de aparelhos de ar-condicionado devolva a um cliente o valor integral pago por um produto com defeito. |
| OFF 2 | `b69cba04.wav` | 12.27 | Segundo os autos, o consumidor comprou o aparelho em março de dois mil e vinte e quatro por três mil cento e cinquenta e oito reais. O equipamento passou a apresentar problemas de funcionamento. |
| OFF 3 | `1176cd38.wav` | 12.75 | O cliente relatou que procurou a fabricante e a assistência técnica autorizada, mas o problema não foi resolvido no prazo legal. A empresa não apresentou provas para contestar o relato do consumidor. |
| OFF 4 | `139eb1cd.wav` | 14.11 | A juíza aplicou o artigo dezoito do Código de Defesa do Consumidor. A norma estabelece que os fornecedores respondem solidariamente pelos vícios de qualidade que tornam os produtos impróprios ou inadequados ao consumo. |
| OFF 5 | `86767f06.wav` | 11.71 | Se o problema não for resolvido no prazo de trinta dias, o consumidor pode exigir a substituição do produto, a devolução imediata da quantia paga ou o abatimento proporcional do preço. |
| OFF 6 | `999caa58.wav` | 17.39 | Quanto aos danos morais, a sentença considerou que o caso foi além de um atendimento malsucedido. Para a Justiça, o conjunto de dificuldades enfrentadas pelo cliente para solucionar o defeito de um produto novo ultrapassou o mero aborrecimento e justificou a indenização. |

### Atribuição do B2 de 08/12

Lívia apresenta e Leonardo lê a reportagem sobre a seleção da Vara Única de Monte Alegre. A edição de 4 de dezembro do Diário de Justiça eletrônico divulgou o edital. O prazo de um ano começa na homologação. Não fixar data final nem anunciar convocação imediata.

### B2 de 08/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 36.48 segundos de locução bruta. A transcrição recuperou 4 de dezembro e um ano. Na alternativa de Leonardo `0f487938.wav` (11,39 s) para o OFF 3, o reconhecimento recuperou as condições da convocação, mas ainda divergiu em “homologação”. Conferir também o nome de Monte Alegre e a palavra “edital”. Comparar as versões por escuta. Texto alternativo — O prazo de validade é de um ano. A contagem começa com a homologação do resultado. A convocação depende da ordem de classificação e da ordem administrativa. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `a4ffe7cc.wav` | 6.79 | Vara Única de Monte Alegre homologa resultado final da seleção para estágio de pós-graduação em Direito. |
| OFF 1 | `953899df.wav` | 12.79 | A Vara Única da Comarca de Monte Alegre publicou e homologou a classificação final dos candidatos aprovados na seleção para estágio remunerado de pós-graduação em Direito. |
| OFF 2 | `ae8f8ab5.wav` | 6.47 | O edital foi divulgado na edição de quatro de dezembro do Diário de Justiça eletrônico. |
| OFF 3 | `d7152286.wav` | 10.43 | A seleção tem validade de um ano, a contar da data de homologação. A convocação dependerá da ordem de classificação e da ordem administrativa. |

### Atribuição do B3 de 08/12

Leonardo apresenta e Samuel lê o boletim sobre o Prêmio Maria Socorro Pinto de Oliveira. O deferimento das inscrições não equivale a aprovação ou classificação das propostas. A publicação ocorreu em 4 de dezembro e o prazo para contestação terminou no dia 10. Preservar a referência histórica e conferir a grafia de comitevf@tjrn.jus.br em tomada separada.

### B3 de 08/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 63.86 segundos de locução bruta. O reconhecimento recuperou a distinção entre deferimento e aprovação e o dia 10. Conferir por escuta o nome do prêmio e o e-mail comitevf@tjrn.jus.br. Nem o OFF 4 nem a alternativa soletrada `dbb10378.wav` (Samuel, 7,27 s) tiveram o endereço recuperado integralmente. Não liberar sem verificar se todos os caracteres foram pronunciados. Texto alternativo — Anote o endereço. Cê, ó, eme, i, tê, ê, vê, efe. Arroba, tê, jota, erre, ene. Ponto, jota, u, esse. Ponto, bê, erre. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `b6baaeb7.wav` | 9.03 | Tribunal de Justiça do Rio Grande do Norte divulga as inscrições deferidas para o Prêmio Maria Socorro Pinto de Oliveira. |
| OFF 1 | `83db54ac.wav` | 15.59 | A comissão avaliadora da terceira edição do Prêmio Maria Socorro Pinto de Oliveira divulgou o resultado da análise das inscrições. O prêmio é do Comitê de Valorização Feminina do Poder Judiciário do Rio Grande do Norte. |
| OFF 2 | `f97f22ce.wav` | 14.39 | O documento foi publicado no Diário da Justiça eletrônico em quatro de dezembro. Mesmo com a inscrição deferida, a comissão pode exigir documentos que comprovem as informações das propostas inscritas. |
| OFF 3 | `6b9fa584.wav` | 8.63 | O prazo para contestar o resultado vai até o dia dez de dezembro. Os candidatos devem encaminhar a solicitação por e-mail. |
| OFF 4 | `fc5b5632.wav` | 5.35 | O endereço é comitê vê efe, arroba tê jota erre ene, ponto jus, ponto bê erre. |
| OFF 5 | `0ba37e0d.wav` | 10.87 | O deferimento da inscrição não significa que a proposta de intervenção foi aprovada ou classificada. As propostas ainda serão avaliadas pela comissão. |

### Atribuição do B4 de 08/12

Samuel apresenta e Lívia lê a programação do Seminário de Ética e Integridade. A edição histórica de 08/12 anuncia o evento de 10/12, das 10h às 12h. Preservar os nomes dos dois palestrantes e seus horários em tomadas distintas. O evento é da Justiça do Trabalho. A segunda palestra trata da Justiça Federal.

### B4 de 08/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 75.21 segundos de locução bruta. O reconhecimento recuperou a data de 10 de dezembro, o período das 10h ao meio-dia e os horários de cada palestra. Conferir por escuta Giovanni Pacelli Carvalho Lustosa da Costa no OFF 3 e Francisco Glauber Pessoa Alves no OFF 4, além dos títulos das palestras e do seminário. As divergências na transcrição não confirmam erro na fala. Manter o anúncio associado à edição histórica de 08/12. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `336ff7b3.wav` | 9.03 | Tribunal Regional do Trabalho do Rio Grande do Norte promove seminário sobre ética, integridade pública e prevenção à fraude. |
| OFF 1 | `69ae1264.wav` | 13.03 | O Tribunal Regional do Trabalho do Rio Grande do Norte, por meio da Escola Judicial, promove no dia dez de dezembro o Seminário de Ética e Integridade, em celebração ao Dia Internacional contra a Corrupção. |
| OFF 2 | `9da92cea.wav` | 9.87 | O evento será presencial, das dez horas ao meio-dia, no auditório da Escola Judicial da vigésima primeira região, com a participação de dois palestrantes. |
| OFF 3 | `347e6d80.wav` | 10.87 | Às dez horas, Giovanni Pacelli Carvalho Lustosa da Costa vai apresentar a palestra Aspectos comportamentais da integridade pública, do triângulo ao hexágono da fraude. |
| OFF 4 | `bceaaae3.wav` | 10.91 | Às onze horas, Francisco Glauber Pessoa Alves vai abordar o tema Do diagnóstico à norma, a construção do Código de Ética e Conduta da Justiça Federal no Rio Grande do Norte. |
| OFF 5 | `4aa0cd8e.wav` | 12.79 | O seminário é destinado a magistrados, servidores, estagiários e trabalhadores terceirizados do tribunal. O objetivo é promover a integração e o aprimoramento institucional da Justiça do Trabalho. |
| OFF 6 | `61fbe5ea.wav` | 8.71 | A programação aborda questões relacionadas à ética, à integridade, à independência e à qualidade de vida no exercício da magistratura. |

### Atribuição do B5 de 08/12

Lívia apresenta e Leonardo lê a notícia da Operação Persona. O Ministério Público do Rio Grande do Norte apoiou o do Maranhão. Preservar o caráter investigativo, a distribuição das prisões e a distinção entre alegações fraudulentas e ordens judiciais reais.

### B5 de 08/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 98.57 segundos de locução bruta. A transcrição recuperou a Operação Persona, o apoio ao Ministério Público do Maranhão e a distribuição de duas prisões na região metropolitana de Fortaleza e uma terceira em Parnamirim. Conferir por escuta a pronúncia de Parnamirim no OFF 3 e a sequência Maranhão, Piauí e Acre no OFF 5. Os três estados citados nesse trecho correspondem aos promotores cuja identidade teria sido usada indevidamente. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `13a602a2.wav` | 10.67 | Ministério Público do Rio Grande do Norte apoia operação do Ministério Público do Maranhão contra grupo investigado por extorsões com perfis falsos de autoridades. |
| OFF 1 | `9bd71212.wav` | 16.27 | O Ministério Público do Rio Grande do Norte prestou apoio ao Ministério Público do Maranhão durante a Operação Persona. A participação ocorreu por meio do Grupo de Atuação Especial de Combate às Organizações Criminosas. |
| OFF 2 | `d3a92d0a.wav` | 13.23 | A operação faz parte de uma investigação iniciada em setembro deste ano para apurar a atuação de uma organização suspeita de fraudes eletrônicas, extorsões e lavagem de dinheiro. |
| OFF 3 | `2acfab91.wav` | 12.79 | Segundo a investigação, o grupo atuava principalmente na região metropolitana de Fortaleza, onde duas pessoas foram presas, e em Parnamirim, onde ocorreu a terceira prisão. |
| OFF 4 | `8dca227c.wav` | 10.63 | De acordo com a apuração, o grupo usava fotografias e dados oficiais de integrantes do Ministério Público para criar perfis falsos no WhatsApp. |
| OFF 5 | `dd493ebb.wav` | 16.19 | Os investigados se passavam por promotores de Justiça do Maranhão, do Piauí e do Acre. Segundo a investigação, eles abordavam pessoas em situação de vulnerabilidade com intimidações ou promessas de benefícios sociais. |
| OFF 6 | `6a43a1c2.wav` | 18.79 | Em uma das fraudes investigadas, as vítimas recebiam informações falsas sobre investigações, dívidas de pensão alimentícia ou mandados de prisão. Sob ameaça de prisão imediata, o grupo exigia pagamentos para supostamente suspender as ordens judiciais. |

### Atribuição do B6 de 08/12

Leonardo apresenta e Samuel lê a reportagem. A eleição no Pleno ocorreu em 2 de dezembro e a posse foi anunciada para o dia 18 às 10h, em Natal. Separar as duas Câmaras de Contas em tomadas distintas e preservar a diferença entre o ingresso como substituto em 2016 e a posse como conselheiro em junho de 2024.

### B6 de 08/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 96.21 segundos de locução bruta. O reconhecimento recuperou a posse em 18 de dezembro às 10h no OFF 1. Para testar outra leitura, substituir a cabeça por `e85d6301.wav`, manter o OFF 1 e substituir o OFF 2 por `5ce90999.wav` e `8431d44c.wav`, nessa ordem. A transcrição alternativa registrou 2017 e 2018. Confirmar por escuta o biênio 2027 e 2028, os nomes completos e a composição das duas câmaras. Não liberar com datas divergentes. Textos alternativos — Novos dirigentes do Tribunal de Contas do Rio Grande do Norte tomam posse em dezoito de dezembro. O mandato abrange os anos de dois mil e vinte e sete e dois mil e vinte e oito. O novo presidente será o conselheiro Antonio Ed Souza Santana. O conselheiro George Montenegro Soares assume a vice-presidência. A eleição foi unânime na sessão do pleno de dois de dezembro. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `ad4ee691.wav` | 11.23 | Dirigentes do Tribunal de Contas do Estado eleitos para o biênio de dois mil e vinte e sete e dois mil e vinte e oito tomam posse no dia dezoito de dezembro. |
| OFF 1 | `3fae4a3c.wav` | 14.39 | A solenidade de posse do novo presidente e dos demais dirigentes do Tribunal de Contas do Rio Grande do Norte será realizada no dia dezoito de dezembro, às dez horas da manhã, no plenário da corte, em Natal. |
| OFF 2 | `f0b063a0.wav` | 15.63 | O conselheiro Antonio Ed Souza Santana assumirá a presidência do tribunal. O vice-presidente será o conselheiro George Montenegro Soares. Os dois foram eleitos por unanimidade em sessão do pleno no dia dois de dezembro. |
| OFF 3 | `3e9bd819.wav` | 14.35 | O conselheiro Carlos Thompson Costa Fernandes ficará à frente da Corregedoria. Gilberto Jales vai dirigir a Escola de Contas Professor Severino Lopes de Oliveira. Poti Júnior será o ouvidor de Contas. |
| OFF 4 | `47c48d83.wav` | 14.07 | A eleição também definiu a composição das duas Câmaras de Contas. O conselheiro Renato Dias vai presidir a primeira Câmara, que terá como integrantes os conselheiros Gilberto Jales e George Soares. |
| OFF 5 | `186dd1c9.wav` | 10.71 | A segunda Câmara será presidida pelo conselheiro Paulo Roberto Alves. Também vão integrar o colegiado os conselheiros Carlos Thompson e Poti Júnior. |
| OFF 6 | `b8c54c58.wav` | 15.83 | Atual vice-presidente da corte, Antonio Ed ingressou no tribunal em dois mil e dezesseis como conselheiro substituto, após aprovação em concurso público. Em junho de dois mil e vinte e quatro, assumiu o cargo de conselheiro. |

### Atribuição do B7 de 08/12

Samuel apresenta e Lívia lê a reportagem. A lista identifica duas magistradas e um servidor. Completar a data truncada “8/” como 8 de dezembro, terça-feira, com base na pasta e na data do roteiro. Separar cada homenageado e a respectiva medalha para revisão.

### B7 de 08/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 76.45 segundos de locução bruta. A transcrição recuperou 8 de dezembro, mas o OFF 2 retornou em outro alfabeto apesar do parâmetro de idioma português. A alternativa de Lívia `aa2c0b50.wav` (6,27 s) recuperou a identificação da medalha. Conferir por escuta os nomes de Martha Danyelle, Sulamita Pacheco e Francisco Chibério da Silva Júnior e suas respectivas honrarias. Texto alternativo — A Medalha do Mérito Social Maria do Céu Fernandes foi entregue à desembargadora Martha Danyelle. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `74434250.wav` | 9.35 | Duas magistradas e um servidor do Tribunal de Justiça recebem medalhas de mérito da Assembleia Legislativa do Rio Grande do Norte. |
| OFF 1 | `7012e2b0.wav` | 13.31 | A Assembleia Legislativa do Rio Grande do Norte homenageou duas magistradas e um servidor do Tribunal de Justiça do estado na sessão solene de entrega da Medalha do Mérito, nesta terça-feira, oito de dezembro. |
| OFF 2 | `18fb2802.wav` | 5.99 | A desembargadora Martha Danyelle recebeu a Medalha do Mérito Social Maria do Céu Fernandes. |
| OFF 3 | `e7607d5b.wav` | 4.95 | A juíza Sulamita Pacheco foi agraciada com a Medalha do Mérito Legislativo. |
| OFF 4 | `0d10a685.wav` | 6.59 | O servidor Francisco Chibério da Silva Júnior recebeu a Medalha em Direitos Humanos Marcos Dionísio. |
| OFF 5 | `41e1e057.wav` | 18.35 | Considerada a mais alta honraria do Parlamento potiguar, a Medalha do Mérito contempla oito categorias. Reconhece serviços prestados à sociedade nas áreas legislativa, cultural, social, educacional e esportiva, além dos direitos humanos, da segurança pública e do trabalho voluntário. |
| OFF 6 | `d34d61f5.wav` | 17.91 | Ao conduzir a solenidade, o presidente da Assembleia Legislativa, deputado Ezequiel Ferreira, destacou que a homenagem celebra as conquistas de uma vida inteira. O reconhecimento valoriza essas trajetórias e inspira novas gerações a trabalhar pelo futuro do Rio Grande do Norte. |

### Atribuição do B8 de 08/12

Lívia apresenta e Leonardo lê a reportagem. Distinguir a denúncia por peculato da condenação em primeira instância por peculato culposo e da absolvição pela Câmara Criminal. O recebimento do valor em outubro de 2011 aparece como alegação. Conferir a pronúncia de Assú.

### B8 de 08/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 107.61 segundos de locução bruta. A transcrição recuperou o ano de 2011, os recursos da defesa e do Ministério Público e a insuficiência de elementos nas duas modalidades. Houve divergências em “absolve”, “Terceira Vara da Comarca de Assú”, “peculato culposo” e “condenação”. Conferir esses trechos por escuta, em especial a abertura e os OFFs 2, 5 e 6. Não inferir erro de fala só pela transcrição. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `4cadba83.wav` | 7.23 | Tribunal de Justiça do Rio Grande do Norte absolve policial civil acusado de se apropriar de dinheiro de fiança. |
| OFF 1 | `a40c7c34.wav` | 13.43 | A Câmara Criminal do Tribunal de Justiça do Rio Grande do Norte absolveu um policial civil acusado de se apropriar de dinheiro recebido para pagamento de fiança na delegacia de Assú. |
| OFF 2 | `e12e8a5e.wav` | 18.67 | O colegiado concluiu que não havia provas suficientes de que o servidor tivesse se apropriado do valor. Também entendeu que a conduta descrita na sentença de primeira instância não preenchia os requisitos para caracterizar o crime de peculato culposo. |
| OFF 3 | `708a8b9a.wav` | 15.51 | O caso teve origem em outubro de dois mil e onze. Na época, o policial trabalhava como escrivão da Polícia Civil em Assú e teria recebido de familiares de um preso uma quantia em dinheiro para o pagamento de fiança. |
| OFF 4 | `ee10a4f9.wav` | 15.87 | Na denúncia, o Ministério Público atribuiu ao servidor o crime de peculato. Esse crime ocorre quando um funcionário público se apropria de dinheiro ou bens, ou faz o desvio desses recursos, em razão do cargo que ocupa. |
| OFF 5 | `c706f9d9.wav` | 20.23 | A terceira Vara da Comarca de Assú afastou a acusação de apropriação intencional e condenou o policial por peculato culposo. Nessa modalidade, a negligência do servidor contribui para o crime praticado por outra pessoa. A pena foi substituída por uma restritiva de direitos. |
| OFF 6 | `87e1dd74.wav` | 16.67 | Tanto a defesa quanto o Ministério Público recorreram da sentença. Ao analisar os recursos, a Câmara Criminal concluiu que não havia elementos suficientes para sustentar a condenação em nenhuma das duas modalidades do crime. |

### Atribuição do B9 de 08/12

Leonardo apresenta e Samuel lê a reportagem. O recurso foi acolhido apenas quanto ao celular, que deve ser devolvido. Manter a condenação a pouco mais de sete anos, o regime inicialmente fechado e os 729 dias-multa. Atribuir os relatos da abordagem aos depoimentos e a conclusão jurídica ao colegiado.

### B9 de 08/12 · fontes de montagem

O histórico confirma os perfis, textos de entrada e 102.77 segundos de locução bruta. A transcrição recuperou a pena de pouco mais de sete anos, o regime inicialmente fechado, os 729 dias-multa e a devolução do celular. Conferir por escuta “zona oeste de Natal”, “Travessa Alicante”, o ano de 2025 e os argumentos da defesa no OFF 4. O ano apareceu fragmentado como “2020 e 5”. Aguardar escuta e montagem antes de publicar.

| Bloco | WAV | Segundos | Texto enviado |
| --- | --- | ---: | --- |
| Cabeça | `7413312b.wav` | 8.39 | Tribunal de Justiça do Rio Grande do Norte confirma condenação por tráfico de drogas no bairro de Felipe Camarão. |
| OFF 1 | `4d219a4b.wav` | 16.19 | A Câmara Criminal do Tribunal de Justiça do Rio Grande do Norte confirmou a condenação de um homem a pouco mais de sete anos de prisão, em regime inicialmente fechado, por tráfico de drogas em Felipe Camarão, na zona oeste de Natal. |
| OFF 2 | `19ce0749.wav` | 15.43 | A condenação também prevê o pagamento de setecentos e vinte e nove dias-multa. O colegiado acolheu o recurso da defesa apenas para afastar a ordem de destruição de um celular. O aparelho deverá ser devolvido ao acusado. |
| OFF 3 | `e4678de3.wav` | 16.19 | Segundo a denúncia, o homem foi abordado na Travessa Alicante em dezessete de dezembro de dois mil e vinte e cinco. Ele transportava e mantinha armazenadas, de acordo com a acusação, substâncias entorpecentes destinadas à venda. |
| OFF 4 | `e46ab2e6.wav` | 13.27 | A defesa questionou a legalidade das buscas pessoal e domiciliar, alegou irregularidades na preservação das provas e pediu a absolvição por falta de elementos que comprovassem o crime. |
| OFF 5 | `cdc236a8.wav` | 15.31 | De acordo com os depoimentos dos policiais, o acusado mudou bruscamente de direção ao perceber a aproximação da viatura e tentou entrar em uma residência. Os agentes o interceptaram antes que ele entrasse no imóvel. |
| OFF 6 | `49f14510.wav` | 17.99 | Durante a revista, os policiais encontraram uma porção de cocaína no bolso da bermuda do acusado. Para a Câmara Criminal, a reação descrita pelos agentes ultrapassou uma suspeita genérica e forneceu elementos objetivos para justificar a busca pessoal. |

### Atribuição do B10 de 08/12

Samuel apresenta e Lívia relata o furto em Ielmo Marinho. A condenação recai sobre o adulto. O outro envolvido tinha 17 anos à época. Não identificar o adolescente.

### Atribuição do B11 de 08/12

Lívia apresenta e Leonardo lê a decisão de Currais Novos. A Justiça negou os pedidos contra a loja de departamentos. Não confundir com o B12.

### Atribuição do B12 de 08/12

Leonardo apresenta e Samuel lê o caso de Natal. A rede de supermercados foi condenada. R$ 8.350 é o valor do Pix. O roteiro não especifica o valor da condenação nem quais pedidos foram integralmente acolhidos.

### Atribuição do B13 de 08/12

Samuel apresenta e Lívia lê a reportagem sobre o Ministério Público do Rio Grande do Norte. Apesar da sigla TJRN no nome do arquivo, a instituição que aderiu à câmara foi o MPRN. A pasta é de 08/12 e o corpo situa a adesão na quarta-feira, 09/12.
