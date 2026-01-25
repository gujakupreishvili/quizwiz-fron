export type quizListType = {
  id: number;
  title: string;
  image: string | null;

  categories: string[];   // კატეგორიების სახელები
  difficulty: string;     // მაგალითად "Hard"

  duration: number;       // წუთებში
  total_users: number;    // რამდენმა მომხმარებელმა გააკეთა

  status: "Completed" | "Not Completed" | "Guest";

  score: number | null;
  max_score: number | null;
  time_taken: number | null;
}