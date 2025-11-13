import React from 'react';

interface ResultViewProps {
  audioUrl: string;
  analysis: string;
  fileName: string;
  onReset: () => void;
}

// A simple markdown parser for the component
const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
    const lines = text.split('\n').map((line, index) => {
        if (line.startsWith('### ')) {
            return <h3 key={index} className="text-lg font-semibold text-indigo-400 mt-4 mb-2">{line.substring(4)}</h3>;
        }
        if (line.startsWith('## ')) {
            return <h2 key={index} className="text-xl font-bold text-indigo-300 mt-6 mb-3">{line.substring(3)}</h2>;
        }
        if (line.startsWith('# ')) {
            return <h1 key={index} className="text-2xl font-bold text-center mb-4">{line.substring(2)}</h1>;
        }
        if (line.startsWith('- ')) {
            return <li key={index} className="text-gray-300 leading-relaxed ml-6 list-disc">{line.substring(2)}</li>;
        }
        if (/^\d+\.\s/.test(line)) {
             return <li key={index} className="text-gray-300 leading-relaxed ml-6">{line}</li>;
        }
        if (line.trim() === '') {
            return <br key={index} />;
        }
        return <p key={index} className="text-gray-300 leading-relaxed">{line}</p>;
    });

    return <div className="space-y-2">{lines}</div>;
};


export const ResultView: React.FC<ResultViewProps> = ({ audioUrl, analysis, fileName, onReset }) => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in">
        <div className="text-center">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-blue-400 to-indigo-500">Guia de Limpeza de Audio - Cena2 Produções</h1>
            <p className="mt-2 text-lg text-gray-400">Rádio Web Justiça Potiguar - Um guia passo a passo para tratar seu áudio no Sound Forge.</p>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 backdrop-blur-sm border border-gray-700">
            <h2 className="text-xl font-semibold mb-4">Áudio Original (para referência)</h2>
            <p className="text-sm text-gray-400 mb-4 truncate">{fileName}</p>
            <audio controls src={audioUrl} className="w-full">
                Your browser does not support the audio element.
            </audio>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 backdrop-blur-sm border border-gray-700">
             <SimpleMarkdown text={analysis} />
        </div>
        
        <div className="flex justify-center items-center space-x-4">
            <button 
                onClick={onReset}
                className="px-6 py-3 bg-indigo-600 rounded-md font-semibold hover:bg-indigo-700 transition-all transform hover:scale-105"
            >
                Analisar Outro Arquivo
            </button>
        </div>
    </div>
  );
};