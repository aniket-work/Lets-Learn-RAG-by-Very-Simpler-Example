import React from 'react';
import Spinner from './Spinner';

interface ResultDisplayProps {
  isLoading: boolean;
  error: string | null;
  answer: string;
  question: string;
  documentName?: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, error, answer, question, documentName }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center text-center h-64">
          <Spinner />
          <p className="mt-4 text-slate-400 font-medium">Analyzing your document...</p>
          <p className="text-sm text-slate-500">This may take a moment.</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="p-4 bg-red-900/50 border border-red-700 rounded-lg text-red-300">
          <p className="font-bold">An Error Occurred</p>
          <p>{error}</p>
        </div>
      );
    }

    if (answer) {
      return (
        <div className="space-y-4 animate-fade-in">
            {documentName && <p className="text-sm text-slate-500">Based on: <span className="font-medium text-slate-400">{documentName}</span></p>}
            <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                <p className="font-semibold text-slate-300">{question}</p>
            </div>
            <div className="prose prose-invert max-w-none prose-p:text-slate-300 prose-strong:text-white">
                <p className="whitespace-pre-wrap">{answer}</p>
            </div>
        </div>
      );
    }

    return (
      <div className="text-center text-slate-500 h-64 flex items-center justify-center">
        <p>Your analysis result will appear here.</p>
      </div>
    );
  };

  return (
    <div className="min-h-[20rem] p-4 bg-slate-900/70 rounded-lg border border-slate-700/50">
        {renderContent()}
    </div>
  );
};

export default ResultDisplay;
