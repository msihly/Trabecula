import { TranslationConfig } from '../index.mjs';

interface TranslateInput {
    config: TranslationConfig;
    language: string;
    texts: string[];
}
type TranslationProgress = (message: string, percent?: number) => void;
declare const createTranslator: () => {
    dispose: () => Promise<void>;
    load: (config: TranslationConfig, onProgress?: TranslationProgress) => Promise<void>;
    translate: ({ config, language, texts }: TranslateInput, onProgress?: TranslationProgress) => Promise<string[]>;
};

export { createTranslator };
export type { TranslateInput, TranslationProgress };
