import React, { useState, useEffect, useCallback } from 'react';
import { AppStatus, ProcessingStep, ProcessingStepStatus } from './types';
import { generateSoundForgeGuide } from './services/geminiService';
import { FileUpload } from './components/FileUpload';
import { ProcessingView } from './components/ProcessingView';
import { ResultView } from './components/ResultView';

// --- React Component ---

const initialSteps: ProcessingStep[] = [
  { name: 'Carregando arquivo de áudio', status: ProcessingStepStatus.PENDING },
  { name: 'Analisando características do áudio (simulado)', status: ProcessingStepStatus.PENDING },
  { name: 'Identificando potenciais problemas de áudio', status: ProcessingStepStatus.PENDING },
  { name: 'Consultando especialista de Sound Forge (IA)', status: ProcessingStepStatus.PENDING },
  { name: 'Gerando guia de limpeza passo a passo', status: ProcessingStepStatus.PENDING },
  { name: 'Formatando o guia de instruções', status: ProcessingStepStatus.PENDING },
  { name: 'Finalizando', status: ProcessingStepStatus.PENDING },
];

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [file, setFile] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<string>('');
  const [originalAudioUrl, setOriginalAudioUrl] = useState<string>('');
  const [processingSteps, setProcessingSteps] = useState<ProcessingStep[]>(initialSteps);

  const runProcessingSimulation = useCallback(async () => {
    if (!file) return;

    // Start Gemini analysis
    const analysisPromise = generateSoundForgeGuide(file.name);

    // Simulate UI processing steps
    for (let i = 0; i < initialSteps.length; i++) {
        setProcessingSteps(prev => prev.map((step, index) => 
            index === i ? { ...step, status: ProcessingStepStatus.ACTIVE } : step
        ));
        
        // Make the simulation feel real
        const delay = i < 4 ? 400 : 800;
        await new Promise(resolve => setTimeout(resolve, delay));

        setProcessingSteps(prev => prev.map((step, index) => 
            index === i ? { ...step, status: ProcessingStepStatus.DONE } : step
        ));
    }
    
    try {
        const analysis = await analysisPromise;
        setAnalysisResult(analysis);
        setStatus(AppStatus.SUCCESS);
    } catch(err) {
        console.error("Processing failed:", err);
        const errorText = 'Falha ao gerar o guia de áudio. Verifique sua conexão ou tente novamente.';
        setErrorMessage(errorText);
        setAnalysisResult(errorText);
        setStatus(AppStatus.ERROR);
    }
    
  }, [file]);
  
  useEffect(() => {
    if (status === AppStatus.PROCESSING) {
      runProcessingSimulation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, runProcessingSimulation]);

  const handleFileUpload = (uploadedFile: File) => {
    setFile(uploadedFile);
    const uploadedFileUrl = URL.createObjectURL(uploadedFile);
    setOriginalAudioUrl(uploadedFileUrl);
    setStatus(AppStatus.PROCESSING);
  };

  const handleReset = () => {
    if (originalAudioUrl) {
      URL.revokeObjectURL(originalAudioUrl);
    }
    setStatus(AppStatus.IDLE);
    setFile(null);
    setErrorMessage('');
    setAnalysisResult('');
    setOriginalAudioUrl('');
    setProcessingSteps(initialSteps);
  };
  
  const renderContent = () => {
    switch(status) {
      case AppStatus.PROCESSING:
        return <ProcessingView steps={processingSteps} fileName={file?.name || ''} />;
      case AppStatus.SUCCESS:
        return <ResultView audioUrl={originalAudioUrl} analysis={analysisResult} fileName={file?.name || ''} onReset={handleReset} />;
      case AppStatus.ERROR:
         return (
            <div className="text-center bg-red-900/50 border border-red-700 p-8 rounded-xl">
                <h2 className="text-2xl font-bold text-red-400">Ocorreu um Erro</h2>
                <p className="mt-2 text-red-300">{errorMessage}</p>
                <button onClick={handleReset} className="mt-6 px-6 py-2 bg-red-600 rounded-md font-semibold hover:bg-red-700 transition-colors">
                    Tentar Novamente
                </button>
            </div>
        );
      case AppStatus.IDLE:
      default:
        return (
            <div className="text-center">
                 <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600 mb-8">Assistente de Audio - Rádio Justiça</h1>
                 <FileUpload onFileUpload={handleFileUpload} setErrorMessage={setErrorMessage} />
                 {errorMessage && <p className="mt-4 text-red-400">{errorMessage}</p>}
            </div>
        );
    }
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 bg-dots">
      <div className="container mx-auto">
        {renderContent()}
      </div>
       <style>{`
          .bg-dots {
            background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0);
            background-size: 2rem 2rem;
          }
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
          }
      `}</style>
    </main>
  );
};

export default App;