
import { GoogleGenAI } from "@google/genai";
import { Language } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const transcribeContent = async (
  base64Content: string,
  mimeType: string,
  language: Language
): Promise<string> => {
  const fileType = mimeType.startsWith('image/') ? 'image' : 'audio';

  const prompt = language === 'Arabic' 
    ? `انسخ النص من ${fileType === 'image' ? 'الصورة' : 'الملف الصوتي'} التالي بدقة.`
    : `Transcribe the text from the following ${fileType} accurately.`;

  const model = 'gemini-2.5-flash';

  const filePart = {
    inlineData: {
      data: base64Content,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [textPart, filePart] },
    });

    return response.text;
  } catch (error) {
    console.error("Error in transcribeContent:", error);
    throw new Error("Failed to get transcription from the AI model.");
  }
};

export const summarizeText = async (
  textToSummarize: string,
  language: Language
): Promise<string> => {
  const prompt = language === 'Arabic'
    ? `لخص الفكرة الرئيسية للنص التالي:\n\n"${textToSummarize}"`
    : `Summarize the main idea of the following text:\n\n"${textToSummarize}"`;

  const model = 'gemini-2.5-flash';

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error in summarizeText:", error);
    throw new Error("Failed to get summary from the AI model.");
  }
};
