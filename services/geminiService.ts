import { GoogleGenAI, Type } from "@google/genai";
import { Tone, Platform, SocialPost, GeminiApiResponse, Language } from '../types';
import { PLATFORM_CONFIG } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const MANDATORY_HASHTAGS = '#amankonten #amanharini #amanloka #amanstori';

const textResponseSchema = {
    type: Type.OBJECT,
    properties: {
        linkedin: {
            type: Type.OBJECT,
            properties: {
                text: { type: Type.STRING, description: `Postingan profesional berformat panjang untuk LinkedIn, yang wajib diakhiri dengan hashtag: ${MANDATORY_HASHTAGS}.` },
                imagePrompt: { type: Type.STRING, description: 'Prompt gambar yang ringkas dan profesional untuk generator AI.' }
            },
            required: ['text', 'imagePrompt']
        },
        twitter: {
            type: Type.OBJECT,
            properties: {
                text: { type: Type.STRING, description: `Postingan singkat dan menarik untuk X/Twitter, di bawah 280 karakter, yang wajib diakhiri dengan hashtag: ${MANDATORY_HASHTAGS}.` },
                imagePrompt: { type: Type.STRING, description: 'Prompt gambar yang ringkas dan dinamis untuk generator AI.' }
            },
            required: ['text', 'imagePrompt']
        },
        instagram: {
            type: Type.OBJECT,
            properties: {
                text: { type: Type.STRING, description: `Caption visual untuk Instagram dengan tagar relevan, yang wajib diakhiri dengan hashtag: ${MANDATORY_HASHTAGS}.` },
                imagePrompt: { type: Type.STRING, description: 'Prompt gambar yang ringkas dan menarik secara visual untuk generator AI.' }
            },
             required: ['text', 'imagePrompt']
        },
        tiktok: {
            type: Type.OBJECT,
            properties: {
                text: { type: Type.STRING, description: `Caption singkat dan trendi untuk TikTok dengan tagar relevan, yang wajib diakhiri dengan hashtag: ${MANDATORY_HASHTAGS}.` },
                imagePrompt: { type: Type.STRING, description: 'Prompt gambar yang ringkas, bersemangat, dan energik untuk generator AI.' }
            },
             required: ['text', 'imagePrompt']
        }
    },
    required: ['linkedin', 'twitter', 'instagram', 'tiktok']
};

async function generateTextAndPrompts(idea: string, tone: Tone, language: Language): Promise<GeminiApiResponse> {
    const toneMapId: Record<Tone, string> = {
        [Tone.PROFESSIONAL]: 'Profesional',
        [Tone.WITTY]: 'Jenaka',
        [Tone.URGENT]: 'Mendesak',
    };
    const toneMapEn: Record<Tone, string> = {
        [Tone.PROFESSIONAL]: 'Professional',
        [Tone.WITTY]: 'Witty',
        [Tone.URGENT]: 'Urgent',
    };
    
    const translatedTone = language === 'id' ? toneMapId[tone] : toneMapEn[tone];
    const languageInstruction = language === 'id' 
        ? 'IN BAHASA INDONESIA' 
        : 'IN ENGLISH';
    const languageName = language === 'id' ? 'Bahasa Indonesia' : 'English';

    const prompt = `
        **Idea:** ${idea}
        **Tone:** ${translatedTone}
        **Language:** ${languageName}
        
        Based on the idea, tone, and language provided, create tailored social media post drafts and corresponding image prompts for each of the following platforms ${languageInstruction}: Instagram, TikTok, X/Twitter, and LinkedIn.
        
        **MANDATORY INSTRUCTION:** Every single generated post text for every platform MUST end with these exact hashtags, in this exact order, at the very end: ${MANDATORY_HASHTAGS}. They should appear after all other content and any other generated hashtags.
        
        - Instagram: Visually driven, with an engaging caption and popular hashtags.
        - TikTok: Trendy, short, and engaging, with relevant hashtags for visibility.
        - X/Twitter: Concise, witty, and attention-grabbing.
        - LinkedIn: Professional, insightful, and detailed.
    `;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: textResponseSchema,
        },
    });

    const jsonText = response.text.trim();
    try {
        return JSON.parse(jsonText) as GeminiApiResponse;
    } catch (e) {
        console.error("Failed to parse Gemini JSON response:", jsonText);
        throw new Error("Menerima struktur data yang tidak valid dari AI. Silakan coba lagi.");
    }
}

async function generateImage(prompt: string, aspectRatio: '1:1' | '16:9' | '9:16'): Promise<string> {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/png',
            aspectRatio,
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/png;base64,${base64ImageBytes}`;
    }
    throw new Error('Image generation failed.');
}

export async function generateSocialContent(idea: string, tone: Tone, language: Language): Promise<SocialPost[]> {
    const contentData = await generateTextAndPrompts(idea, tone, language);
    
    const platforms: Platform[] = [Platform.INSTAGRAM, Platform.TIKTOK, Platform.TWITTER, Platform.LINKEDIN];

    const imageGenerationPromises = platforms.map(platform => {
        const platformKey = platform.toLowerCase() as keyof GeminiApiResponse;
        const prompt = contentData[platformKey].imagePrompt;
        const aspectRatio = PLATFORM_CONFIG[platform].aspectRatio;
        return generateImage(prompt, aspectRatio);
    });

    const imageUrls = await Promise.all(imageGenerationPromises);

    return platforms.map((platform, index) => {
        const platformKey = platform.toLowerCase() as keyof GeminiApiResponse;
        return {
            platform,
            text: contentData[platformKey].text,
            imageUrl: imageUrls[index],
        };
    });
}