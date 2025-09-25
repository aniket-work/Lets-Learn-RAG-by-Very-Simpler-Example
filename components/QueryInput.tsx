import React, { useState } from 'react';
import { SendIcon } from './icons';

interface QueryInputProps {
  onSubmit: (query: string) => void;
  disabled?: boolean;
}

const QueryInput: React.FC<QueryInputProps> = ({ onSubmit, disabled }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (query.trim()) {
      onSubmit(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={disabled ? "Upload a document to ask a question" : "e.g., What is the main conclusion of the document?"}
        className="w-full bg-slate-700/80 border border-slate-600 rounded-md p-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow resize-none disabled:cursor-not-allowed disabled:opacity-50"
        rows={3}
        disabled={disabled}
      />
      <button
        type="submit"
        disabled={disabled}
        className="px-4 py-2 bg-sky-600 text-white rounded-md font-semibold hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-sky-500 transition-colors disabled:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center"
        aria-label="Submit question"
      >
        <SendIcon className="w-5 h-5" />
      </button>
    </form>
  );
};

export default QueryInput;
