import React from 'react';
import { Language } from '../types';

interface LanguageSwitcherProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  isLoading: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ language, setLanguage, isLoading }) => {
  return (
    <div className="flex justify-center items-center gap-2 mb-8 bg-slate-800/50 border border-slate-700 rounded-full p-1 max-w-xs mx-auto">
      <button
        onClick={() => setLanguage('id')}
        disabled={isLoading}
        className={`px-6 py-1.5 rounded-full text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed ${
          language === 'id' ? 'bg-purple-600 text-white' : 'text-slate-300 hover:bg-slate-700/50'
        }`}
      >
        Indonesia
      </button>
      <button
        onClick={() => setLanguage('en')}
        disabled={isLoading}
        className={`px-6 py-1.5 rounded-full text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed ${
          language === 'en' ? 'bg-purple-600 text-white' : 'text-slate-300 hover:bg-slate-700/50'
        }`}
      >
        English
      </button>
    </div>
  );
};
