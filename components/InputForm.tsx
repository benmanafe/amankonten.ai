import React from 'react';
import { Tone, Language } from '../types';
import { t, getToneDisplay } from '../lib/i18n';

interface InputFormProps {
  idea: string;
  setIdea: (idea: string) => void;
  tone: Tone;
  setTone: (tone: Tone) => void;
  onSubmit: () => void;
  isLoading: boolean;
  language: Language;
}

export const InputForm: React.FC<InputFormProps> = ({
  idea,
  setIdea,
  tone,
  setTone,
  onSubmit,
  isLoading,
  language,
}) => {
  const tones = Object.values(Tone);
  const toneDisplay = getToneDisplay(language);

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 shadow-lg">
      <textarea
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder={t('ideaPlaceholder', language)}
        className="w-full h-28 p-4 bg-slate-900 border border-slate-600 rounded-lg placeholder-slate-500 focus:ring-2 focus:ring-purple-500 focus:outline-none transition resize-none"
        disabled={isLoading}
      />
      <div className="mt-4">
        <label className="block text-sm font-medium text-slate-400 mb-2">
          {t('toneLabel', language)}
        </label>
        <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
          {tones.map((t) => (
            <button
              key={t}
              onClick={() => setTone(t)}
              className={`w-full py-2 text-sm font-semibold rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500 ${
                tone === t
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-300 hover:bg-slate-700/50'
              }`}
              disabled={isLoading}
            >
              {toneDisplay[t]}
            </button>
          ))}
        </div>
      </div>
      <button
        onClick={onSubmit}
        disabled={isLoading || !idea.trim()}
        className="mt-6 w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {t('buttonGenerating', language)}
          </>
        ) : (
          t('buttonGenerate', language)
        )}
      </button>
    </div>
  );
};
