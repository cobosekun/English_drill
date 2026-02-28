import type { EikenLevel } from "./vocabulary";

export type WritingQuestion = {
  sentence: string;
  blankWord: string;
  choices: string[];
  translation: string;
  level: EikenLevel;
};

export type WritingResult = {
  isCorrect: boolean;
  correctAnswer: string;
  explanation: string;
};
