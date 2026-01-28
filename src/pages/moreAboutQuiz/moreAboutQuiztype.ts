
export type SimilarQuiz = {
  id: number
  title: string
  image: string
  duration: number
  categories: string[] 
  status: string
  total_users: number
  difficulty: string
}
export type moreAboutQuizType = {
  id: number
  title: string
  description: string | null
  image: string
  duration: number
  question_count: number
  total_score: number
  total_users: number
  status: "Completed" | "Not Completed"
  categories: string[]
  similar_quizzes: SimilarQuiz[]
  difficulty: string

}