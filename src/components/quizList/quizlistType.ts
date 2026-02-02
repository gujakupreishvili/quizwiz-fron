export type quizListType = {
  id: number;
  title: string;
  image: string;

  categories: string[];   
  difficulty: string;
  difficulty_color: string;    

  duration: number;       
  total_users: number; 
  completed_at: string | null; 

  status: "Completed" | "Not Completed" | "Guest";

  score: number | null;
  max_score: number | null;
  time_taken: number | null;
}