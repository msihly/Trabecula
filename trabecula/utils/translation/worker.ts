import path from "path";
import {
  makeTranslationPrompt,
  TRANSLATION_MODEL,
  TranslationConfig,
} from "trabecula/utils/translation";

interface ModelProgress {
  file?: string;
  progress?: number;
  status: "done" | "download" | "initiate" | "progress" | "ready";
}

interface TextGenerator {
  (
    prompt: string,
    options: {
      add_special_tokens: false;
      do_sample: false;
      max_new_tokens: number;
      repetition_penalty: number;
      return_full_text: false;
    },
  ): Promise<Array<{ generated_text: string }>>;
  dispose: () => Promise<void>;
  tokenizer: {
    apply_chat_template: (
      chat: Array<{ content: string; role: "user" }>,
      options: { add_generation_prompt: false; tokenize: false },
    ) => string;
    encode: (text: string) => number[];
  };
}

interface TransformersModule {
  env: { allowRemoteModels: boolean; cacheDir: string };
  pipeline: (
    task: "text-generation",
    model: string,
    options: {
      device: "cpu";
      dtype: TranslationConfig["quantization"];
      progress_callback: (progress: ModelProgress) => void;
    },
  ) => Promise<TextGenerator>;
}

export interface TranslateInput {
  config: TranslationConfig;
  language: string;
  texts: string[];
}

export type TranslationProgress = (message: string, percent?: number) => void;

const MAX_NEW_TOKENS_PER_SOURCE_TOKEN = 3;
const MIN_NEW_TOKENS = 32;
const REPETITION_PENALTY = 1.05;

export const createTranslator = () => {
  let generator: TextGenerator = null;
  let generatorKey = "";
  let transformers: TransformersModule = null;

  const dispose = async () => {
    await generator?.dispose();
    generator = null;
    generatorKey = "";
  };

  const getGenerator = async (config: TranslationConfig, onProgress?: TranslationProgress) => {
    const key = `${config.modelCachePath}:${config.quantization}`;

    if (generator && generatorKey === key) return generator;

    await dispose();

    transformers ??= require("@huggingface/transformers") as TransformersModule;

    transformers.env.allowRemoteModels = config.modelDownloads;
    transformers.env.cacheDir = path.resolve(config.modelCachePath);

    let reportedProgress = -1;

    onProgress?.("Preparing translation model.");

    generator = await transformers.pipeline("text-generation", TRANSLATION_MODEL, {
      device: "cpu",
      dtype: config.quantization,
      progress_callback: ({ file, progress, status }) => {
        if (status === "ready") {
          onProgress?.("Translation model loaded.");
        } else if (status === "progress" && progress !== undefined) {
          const percent = Math.round(progress);

          if (reportedProgress !== percent) {
            reportedProgress = percent;

            if (percent === 100) onProgress?.("Loading translation model.");
            else onProgress?.(`Downloading translation model: ${file}.`, percent);
          }
        }
      },
    });

    generatorKey = key;

    return generator;
  };

  const load = async (config: TranslationConfig, onProgress?: TranslationProgress) => {
    await getGenerator(config, onProgress);
  };

  const translate = async (
    { config, language, texts }: TranslateInput,
    onProgress?: TranslationProgress,
  ) => {
    const generate = await getGenerator(config, onProgress);
    const translations: string[] = [];

    for (const text of texts) {
      if (!text.trim()) translations.push(text);
      else {
        const source = text.trim();

        const prompt = generate.tokenizer.apply_chat_template(
          [{ content: makeTranslationPrompt(source, language), role: "user" }],
          { add_generation_prompt: false, tokenize: false },
        );

        const [output] = await generate(prompt, {
          add_special_tokens: false,
          do_sample: false,
          max_new_tokens:
            generate.tokenizer.encode(source).length * MAX_NEW_TOKENS_PER_SOURCE_TOKEN +
            MIN_NEW_TOKENS,
          repetition_penalty: REPETITION_PENALTY,
          return_full_text: false,
        });

        translations.push(output.generated_text.trim());
      }
    }

    return translations;
  };

  return { dispose, load, translate };
};
