import { Tone, Language } from "../types";

const translations = {
  // App.tsx
  subtitle: {
    id: "Wujudkan Ide Kreatif lewat Konten Medsosmu dengan AI",
    en: "Your AI-Driven Social Media Content Powerhouse for Endless Creativity"
  },
  errorIdea: {
    id: "Silakan masukkan ide konten.",
    en: "Please enter a content idea."
  },
  errorGeneric: {
    id: "Terjadi kesalahan saat membuat konten. Silakan coba lagi.",
    en: "An error occurred while generating content. Please try again."
  },
  // InputForm.tsx
  ideaPlaceholder: {
    id: "Masukkan ide kontenmu... misal:, 'mulai hari baru dengan sebuah senyuman'",
    en: "Enter your content idea... e.g., 'start a new day freshly with a smile'"
  },
  toneLabel: {
    id: "Pilih Mood",
    en: "Select Tone"
  },
  toneProfessional: {
    id: "Profesional",
    en: "Professional"
  },
  toneWitty: {
    id: "Cerdas",
    en: "Witty"
  },
  toneUrgent: {
    id: "Segera",
    en: "Urgent"
  },
  buttonGenerating: {
    id: "Membuat...",
    en: "Generating..."
  },
  buttonGenerate: {
    id: "✨ Buat Konten",
    en: "✨ Generate Content"
  },
  // ResultCard.tsx
  copyButton: {
    id: "Salin Teks",
    en: "Copy Text"
  },
  copiedButton: {
    id: "Tersalin!",
    en: "Copied!"
  },
  downloadImage: {
    id: "Unduh Gambar",
    en: "Download Image"
  }
};

type TranslationKey = keyof typeof translations;

export const t = (key: TranslationKey, lang: Language): string => {
  return translations[key][lang] || translations[key]['id'];
};

export const getToneDisplay = (lang: Language): Record<Tone, string> => ({
    [Tone.PROFESSIONAL]: t('toneProfessional', lang),
    [Tone.WITTY]: t('toneWitty', lang),
    [Tone.URGENT]: t('toneUrgent', lang),
});