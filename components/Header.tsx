import React from 'react';
import { BrainCircuitIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="p-4 md:p-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto flex items-center gap-4">
        <BrainCircuitIcon className="w-10 h-10 text-sky-400"/>
        <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">
            AI Document Analyst
            </h1>
            <p className="text-sm text-slate-400">Upload a document and get answers with Gemini</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
