import React, { useState, useRef, useCallback } from 'react';
import { UploadIcon, FileTextIcon, XIcon } from './icons';

interface FileUploaderProps {
  onFileSelect: (file: File | null) => void;
  disabled?: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect, disabled }) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFileName(null);
    onFileSelect(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".txt"
        disabled={disabled}
      />
      <div
        onClick={handleButtonClick}
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors duration-300 
                    ${disabled ? 'cursor-not-allowed bg-slate-800/50 border-slate-700 text-slate-500' : 
                    'border-slate-600 hover:border-sky-500 hover:bg-slate-700/50 text-slate-400'}`}
      >
        {fileName ? (
          <div className="flex items-center justify-center gap-3">
            <FileTextIcon className="w-6 h-6 text-sky-400" />
            <span className="font-medium text-slate-200">{fileName}</span>
            <button 
                onClick={handleRemoveFile} 
                className="p-1 rounded-full hover:bg-slate-600 transition-colors"
                aria-label="Remove file"
                disabled={disabled}
            >
                <XIcon className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <UploadIcon className="w-8 h-8" />
            <p className="font-semibold">Click to upload a document</p>
            <p className="text-sm">(.txt files only)</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUploader;
