export type Language = 'id' | 'en';

export enum Tone {
  PROFESSIONAL = 'Professional',
  WITTY = 'Witty',
  URGENT = 'Urgent',
}

export enum Platform {
  INSTAGRAM = 'INSTAGRAM',
  TIKTOK = 'TIKTOK',
  TWITTER = 'TWITTER',
  LINKEDIN = 'LINKEDIN',
}

export interface SocialPost {
  platform: Platform;
  text: string;
  imageUrl: string;
}

export interface GeneratedContent {
  text: string;
  imagePrompt: string;
}

export interface GeminiApiResponse {
  linkedin: GeneratedContent;
  twitter: GeneratedContent;
  instagram: GeneratedContent;
  tiktok: GeneratedContent;
}