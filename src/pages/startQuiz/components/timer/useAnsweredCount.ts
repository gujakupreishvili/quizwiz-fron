import type { SelectedAnswers } from "./timerType";

export const countAnsweredQuestions = (selectedAnswers: SelectedAnswers) => {
  if (!selectedAnswers) return 0;

  return Object.values(selectedAnswers).filter(
    (answers) => answers.length > 0
  ).length;
}