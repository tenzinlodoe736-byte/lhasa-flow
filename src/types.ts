export type AppView = 'typing' | 'dictionary' | 'translator' | 'practice';

export interface TypingStats {
  wpm: number;
  accuracy: number;
  errors: number;
  timeElapsed: number;
}

export interface WordDefinition {
  word: string;
  phonetic?: string;
  partOfSpeech: string;
  definition: string;
  example?: string;
  etymology?: string;
  synonyms: string[];
}

export interface TranslationResult {
  translatedText: string;
  detectedLanguage?: string;
  explanation?: string;
}
