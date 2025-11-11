import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { ResultCard } from './components/ResultCard';
import { generateSocialContent } from './services/geminiService';
import { SocialPost, Tone, Platform, Language } from './types';
import { PLATFORM_CONFIG } from './constants';
import { LogoIcon } from './components/icons/LogoIcon';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { t } from './lib/i18n';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('id');
  const [idea, setIdea] = useState('');
  const [tone, setTone] = useState<Tone>(Tone.PROFESSIONAL);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<SocialPost[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!idea.trim()) {
      setError(t('errorIdea', language));
      return;
    }
    setIsLoading(true);
    setError(null);
    setResults([]);

    try {
      const generatedContent = await generateSocialContent(idea, tone, language);
      setResults(generatedContent);
    } catch (err) {
      console.error(err);
      setError(t('errorGeneric', language));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <div className="container mx-auto px-4 py-8">
        <LanguageSwitcher
            language={language}
            setLanguage={setLanguage}
            isLoading={isLoading}
        />
        <header className="text-center mb-10">
          <div className="flex items-center justify-center gap-4 mb-2">
            <LogoIcon />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
              Amankonten
            </h1>
          </div>
          <p className="text-slate-400 text-lg">
            {t('subtitle', language)}
          </p>
        </header>

        <main>
          <div className="max-w-3xl mx-auto">
            <InputForm
              idea={idea}
              setIdea={setIdea}
              tone={tone}
              setTone={setTone}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              language={language}
            />
          </div>

          {error && (
            <div className="text-center my-8 bg-red-900/50 border border-red-500 text-red-300 p-4 rounded-lg max-w-3xl mx-auto">
              <p>{error}</p>
            </div>
          )}

          <div className="mt-12">
            {isLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(Object.keys(Platform) as Array<keyof typeof Platform>).map((key) => (
                    <div key={key} className="bg-slate-800/50 p-4 rounded-lg animate-pulse">
                        <div className="w-10 h-10 bg-slate-700 rounded-full mb-4"></div>
                        <div className="w-full h-48 bg-slate-700 rounded-md mb-4"></div>
                        <div className="h-4 bg-slate-700 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-slate-700 rounded w-1/2 mb-4"></div>
                        <div className="h-4 bg-slate-700 rounded w-full"></div>
                    </div>
                ))}
              </div>
            )}
            
            {results.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {results.map((post) => (
                  <ResultCard
                    key={post.platform}
                    post={post}
                    icon={PLATFORM_CONFIG[post.platform].icon}
                    language={language}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
