import { GoogleGenAI } from "@google/genai";
import { WordDefinition, TranslationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function defineWord(word: string, language: string = "Tibetan"): Promise<WordDefinition> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Provide a detailed dictionary definition for the following ${language} word: "${word}". Include phonetic transcription, part of speech, definition in English, an example sentence, etymology (if interesting), and synonyms. Return the result in a clean JSON format matching this structure: { word: string, phonetic: string, partOfSpeech: string, definition: string, example: string, etymology: string, synonyms: string[] }`,
    config: {
      responseMimeType: "application/json"
    }
  });

  try {
    return JSON.parse(response.text) as WordDefinition;
  } catch (e) {
    throw new Error("Failed to parse word definition");
  }
}

export async function translateText(text: string, targetLang: string, sourceLang: string = "auto"): Promise<TranslationResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Translate this text from ${sourceLang} to ${targetLang}: "${text}". 
    Include:
    1. Precise translation.
    2. A brief note on cultural nuance or grammatical complexity.
    Return as JSON: { translatedText: string, detectedLanguage: string, explanation: string }`,
    config: {
      responseMimeType: "application/json"
    }
  });

  try {
    return JSON.parse(response.text) as TranslationResult;
  } catch (e) {
    throw new Error("Complex translation failed");
  }
}

export async function getStructuredLesson(module: string): Promise<string[]> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a structured Tibetan typing lesson for the module: "${module}". 
    Modules like "Home Row", "Vowels", "Complex Consonants", "Common Suffixes", or "Spiritual Verses".
    Return as a JSON array of strings containing 5-10 items relevant to that module.`,
    config: {
      responseMimeType: "application/json"
    }
  });

  try {
    return JSON.parse(response.text) as string[];
  } catch (e) {
    return ["བཀྲ་ཤིས་བདེ་ལེགས།", "ང་བོད་ལ་དགའ་པོ་ཡོད།"];
  }
}

