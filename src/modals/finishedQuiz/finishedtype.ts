export type QuizInfo = {
  id: number;
  title: string;
  difficulty: string;
  difficulty_color: string;
  question_count: number;
}

export type QuizResultData = {
  max_score: number;
  quiz: QuizInfo;
  score: number;
  status: "completed" | "not_completed" | string;
  time_taken: number;
  wrong_count: number;
}

export type QuizResultResponse = {
  result: {
    data: QuizResultData;
  };
}

export type FinishedQuizProps = {
  result: QuizResultResponse['result']; 
  closeModal: VoidFunction
}