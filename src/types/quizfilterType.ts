export type QuizFilterType = {
  levels?: number[];
  categories?: number[];
  my_quizzes?: boolean;
  not_completed?: boolean;
  sort?: "newest" | "oldest" | "a-z" | "z-a";
};
