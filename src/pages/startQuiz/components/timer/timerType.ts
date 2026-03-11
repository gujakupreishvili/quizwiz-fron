export type TimerType = {
  handleSubmit: VoidFunction;
  timeFormatted: string;
  totalQuestions?: number;
  selectedAnswers?: Record<number, number[]>;
  category?: string;
  questionCount?: number;
  totalPoints?: number;
  plays?: number;
  duration?: number;
};
export type SelectedAnswers = Record<string, unknown[]> | undefined;
