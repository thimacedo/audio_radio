
import React, { useState, useCallback } from 'react';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  setErrorMessage: (message: string) => void;
}

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M12 15l0 6m0 0l-3-3m3 3l3-3" />
    </svg>
);


export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, setErrorMessage }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (files: FileList | null) => {
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === 'audio/mpeg') {
        onFileUpload(file);
        setErrorMessage('');
      } else {
        setErrorMessage('Por favor, envie um arquivo MP3 válido.');
      }
    }
  };

  const onDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  }, [onFileUpload, setErrorMessage]);

  return (
    <div 
        className={`w-full max-w-2xl mx-auto border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${isDragging ? 'border-indigo-400 bg-gray-800' : 'border-gray-600 hover:border-indigo-500 hover:bg-gray-800/50'}`}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onClick={() => document.getElementById('file-upload-input')?.click()}
    >
      <input
        type="file"
        id="file-upload-input"
        className="hidden"
        accept=".mp3"
        onChange={(e) => handleFileChange(e.target.files)}
      />
      <div className="flex flex-col items-center justify-center space-y-4">
        <UploadIcon />
        <p className="text-lg font-semibold text-gray-300">
          Arraste e solte seu arquivo MP3 aqui
        </p>
        <p className="text-gray-400">ou</p>
        <button type="button" className="px-6 py-2 bg-indigo-600 rounded-md font-semibold hover:bg-indigo-700 transition-colors">
          Selecione um arquivo
        </button>
      </div>
    </div>
  );
};
