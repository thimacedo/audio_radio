import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateSoundForgeGuide(fileName: string): Promise<string> {
  const prompt = `
    Aja como um engenheiro de áudio profissional especializado no software Sound Forge. Um usuário enviou um arquivo de áudio chamado "${fileName}".
    Sua tarefa é criar um guia passo a passo detalhado sobre como limpar e masterizar este áudio.

    **PLUG-INS DISPONÍVEIS:**
    O usuário forneceu uma lista dos seguintes plug-ins VST disponíveis. **Você DEVE priorizar o uso destes plug-ins no seu guia.**

    - **Para Redução de Ruído:** Elgato Noise Removal, BL-Denoiser-v5.1.2-win, eFX_Gate, smartgate
    - **Para Equalização (EQ):** Elgato EQ, Marvel GEQ, Overtone GEQ, PrimeEQ, Modern Equalizer, TEQ-421
    - **Para Dinâmica (Compressão/Limitação):** Elgato Compressor, eFX_Compressor, TDR Kotelnikov, EBusLim, eFX_Limiter
    - **Para Sibilância (De-Esser):** de-esser, eFX_DeEsser
    - **Para Efeitos e Outros:** eFX_Reverb, coreFX Delay, eFX_StereoDelay, eFX_VocalStrip, Voxformer, VariVerb Pro

    Se um plug-in essencial para uma tarefa comum não estiver claro na lista, você pode mencionar um plug-in nativo padrão do Sound Forge (como "Noise Reduction" ou "Paragraphic EQ"), mas sempre dê preferência aos plug-ins da lista fornecida.

    **INSTRUÇÕES PARA O GUIA:**
    O guia deve ser prático e fácil de seguir. Para cada passo, especifique:
    1. O nome exato do plug-in a ser usado, extraído da lista acima (ex: 'VST FX' > 'Elgato Noise Removal').
    2. Uma breve explicação do que o passo fará.
    3. As configurações (parâmetros) recomendadas para o plug-in. Seja específico com valores (ex: Threshold: -30 dB, Ratio: 3:1, Attack: 10ms).

    Formate a saída em Markdown. Comece com um título principal para o guia. Use subtítulos para cada passo do processo.

    **EXEMPLO DE ESTRUTURA PARA UM PASSO:**
    ### Passo 1: Redução de Ruído com Elgato Noise Removal
    **Objetivo:** Remover o ruído de fundo constante (hiss ou chiado) do áudio.
    **Instruções:**
    1. No menu, vá em 'VST FX' e selecione 'Elgato Noise Removal'.
    2. Ajuste o controle 'Threshold' para o nível onde o ruído desaparece, mas a voz principal não é afetada. Comece em torno de -40dB e ajuste conforme necessário.
    3. Use o botão 'Preview' para ouvir o resultado em tempo real. Se o som principal parecer muito fino ou artificial, diminua a intensidade.
    4. Quando estiver satisfeito, clique em 'OK' para aplicar o efeito.

    Crie um guia completo com pelo menos 4 passos, cobrindo as etapas essenciais de limpeza de áudio como redução de ruído, equalização, controle de sibilância (de-essing) e compressão/normalização de volume, usando os plug-ins da lista.
    `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    // FIX: Added curly braces to enclose the catch block statements, fixing a syntax error.
    console.error("Error generating Sound Forge guide:", error);
    return "Ocorreu um erro ao gerar o guia de áudio. O modelo de IA pode estar temporariamente indisponível. Por favor, tente novamente.";
  }
}
