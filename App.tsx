import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import FileUploader from './components/FileUploader';
import QueryInput from './components/QueryInput';
import ResultDisplay from './components/ResultDisplay';
import { analyzeDocument } from './services/geminiService';

const App: React.FC = () => {
  const [document, setDocument] = useState<{ name: string; content: string } | null>(null);
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback((file: File | null) => {
    if (!file) {
      setDocument(null);
      return;
    }
    
    if (file.type !== 'text/plain') {
        setError('Invalid file type. Please upload a .txt file.');
        setDocument(null);
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setDocument({ name: file.name, content });
      setError(null); // Clear previous errors
      setAnswer(''); // Clear previous answer
    };
    reader.onerror = () => {
        setError('Failed to read the file.');
        setDocument(null);
    }
    reader.readAsText(file);
  }, []);

  const handleQuerySubmit = useCallback(async (query: string) => {
    if (!document) {
      setError('Please upload a document first.');
      return;
    }
    if (!query.trim()) {
      setError('Please enter a question.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnswer('');
    setQuestion(query);

    try {
      const result = await analyzeDocument(document.content, query);
      setAnswer(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to get answer: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [document]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col gap-8 p-6 bg-slate-800/50 rounded-2xl border border-slate-700 shadow-lg">
          <div>
            <h2 className="text-xl font-semibold mb-3 text-sky-400 flex items-center">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-sky-500/20 text-sky-300 mr-3 font-bold text-lg">1</span>
              Upload Document
            </h2>
            <FileUploader onFileSelect={handleFileSelect} disabled={isLoading} />
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-3 text-sky-400 flex items-center">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-sky-500/20 text-sky-300 mr-3 font-bold text-lg">2</span>
              Ask a Question
            </h2>
            <QueryInput onSubmit={handleQuerySubmit} disabled={!document || isLoading} />
          </div>
        </div>
        <div className="h-full p-6 bg-slate-800/50 rounded-2xl border border-slate-700 shadow-lg sticky top-8">
            <h2 className="text-xl font-semibold mb-4 text-sky-400">Analysis Result</h2>
            <ResultDisplay
                isLoading={isLoading}
                error={error}
                answer={answer}
                question={question}
                documentName={document?.name}
            />
        </div>
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
