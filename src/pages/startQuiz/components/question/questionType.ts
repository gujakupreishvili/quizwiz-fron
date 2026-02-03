import type { Question } from "@/pages/startQuiz/startQuizType";

export type questionProps = {
  data: Question[];
  selectedAnswers: Record<number, number[]>;
  toggleAnswer: (questionId: number, answerId: number, maxPoints: number) => VoidFunction;
}