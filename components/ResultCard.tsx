import React, { useState } from 'react';
import { SocialPost, Language } from '../types';
import { t } from '../lib/i18n';
import { DownloadIcon } from './icons/DownloadIcon';

interface ResultCardProps {
  post: SocialPost;
  icon: React.ReactElement;
  language: Language;
}

const CopyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
);

const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);


export const ResultCard: React.FC<ResultCardProps> = ({ post, icon, language }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(post.text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = post.imageUrl;
        link.download = `amankonten-${post.platform.toLowerCase()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden flex flex-col shadow-lg">
      <div className="p-4 flex items-center gap-3 bg-slate-900/50">
        <div className="w-8 h-8">{icon}</div>
        <h3 className="font-bold text-lg text-slate-200">{post.platform}</h3>
      </div>
      
      <div className="relative group">
        <img src={post.imageUrl} alt={`Generated for ${post.platform}`} className="w-full object-cover" />
        <button
            onClick={handleDownload}
            title={t('downloadImage', language)}
            aria-label={t('downloadImage', language)}
            className="absolute top-2 right-2 bg-black/50 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/75 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-white"
        >
            <DownloadIcon />
        </button>
      </div>
      
      <div className="p-4 flex-grow flex flex-col">
        <p className="text-slate-300 text-sm whitespace-pre-wrap flex-grow mb-4">
            {post.text}
        </p>
        <button 
            onClick={handleCopy}
            className={`w-full mt-auto py-2 px-4 rounded-md text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
                copied
                ? 'bg-green-600 text-white'
                : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
            }`}
        >
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? t('copiedButton', language) : t('copyButton', language)}
        </button>
      </div>
    </div>
  );
};