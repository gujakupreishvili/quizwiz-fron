export type Answer = {
  id: number;
  answer: string;
  is_correct: boolean;
};

export type Question = {
  id: number;
  title: string;
  points: number;
  answers: Answer[];
};
export type QuizData = {
  id: number;
  title: string;
  questions: Question[];
  categories: string[];
  question_count: number;
  total_score: number;
  total_users: number;
  duration: number;
};

export type QuizSubmitPayload = {
  answers: {
    [questionId: number]: number[];
  };
  time_taken: number;
};
export type UseCountdownTimerProps ={ 
  durationInMinutes: number; 
  onTimeUp?: VoidFunction;
}