type TranslationQuantization = "fp16" | "fp32" | "q4" | "q4f16";
interface TranslationConfig {
    modelCachePath: string;
    modelDownloads: boolean;
    quantization: TranslationQuantization;
}
interface TranslationLanguage {
    chineseName: string;
    label: string;
    value: string;
}
declare const TRANSLATION_MODEL = "onnx-community/HY-MT1.5-1.8B-ONNX";
declare const TRANSLATION_LANGUAGES: TranslationLanguage[];
declare const TRANSLATION_QUANTIZATION_OPTIONS: Array<{
    label: string;
    value: TranslationQuantization;
}>;
declare const getTranslationLanguage: (language: string) => TranslationLanguage;
declare const makeTranslationPrompt: (text: string, language: string) => string;

export { TRANSLATION_LANGUAGES, TRANSLATION_MODEL, TRANSLATION_QUANTIZATION_OPTIONS, getTranslationLanguage, makeTranslationPrompt };
export type { TranslationConfig, TranslationLanguage, TranslationQuantization };
