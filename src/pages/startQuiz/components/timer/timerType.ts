export type TimerType = {
  handleSubmit: VoidFunction;
  timeFormatted: string;
  totalQuestions?: number;
  selectedAnswers?: Record<number, number[]>;
};
export type SelectedAnswers = Record<string, unknown[]> | undefined;
