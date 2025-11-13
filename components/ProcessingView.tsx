
import React from 'react';
import { ProcessingStep, ProcessingStepStatus } from '../types';

interface ProcessingViewProps {
  steps: ProcessingStep[];
  fileName: string;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const SpinnerIcon = () => (
    <svg className="animate-spin h-5 w-5 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const PendingIcon = () => (
    <div className="h-5 w-5 flex items-center justify-center">
        <div className="h-2.5 w-2.5 bg-gray-500 rounded-full"></div>
    </div>
);


const StepStatusIcon: React.FC<{ status: ProcessingStepStatus }> = ({ status }) => {
    switch (status) {
        case ProcessingStepStatus.DONE:
            return <CheckIcon />;
        case ProcessingStepStatus.ACTIVE:
            return <SpinnerIcon />;
        case ProcessingStepStatus.PENDING:
        default:
            return <PendingIcon />;
    }
}

export const ProcessingView: React.FC<ProcessingViewProps> = ({ steps, fileName }) => {
  return (
    <div className="w-full max-w-2xl mx-auto bg-gray-800/50 rounded-xl p-8 backdrop-blur-sm border border-gray-700">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-indigo-400">Processando Áudio</h2>
        <p className="text-gray-400 mt-2 truncate">Analisando e limpando <span className="font-semibold text-gray-300">{fileName}</span>...</p>
      </div>
      <div className="mt-8 space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center space-x-4 p-3 bg-gray-800 rounded-lg">
            <StepStatusIcon status={step.status} />
            <span className={`transition-colors duration-300 ${step.status !== ProcessingStepStatus.PENDING ? 'text-gray-200' : 'text-gray-500'}`}>{step.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
