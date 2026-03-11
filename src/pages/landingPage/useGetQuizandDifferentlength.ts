import { useAllCategories, useAllQuiz } from "@/hook"
export const useGetQuizadnDiffernetlength = () => {
  const {totalQuizzes} = useAllQuiz()
  const{data} = useAllCategories()
  return{
    totalQuizzes,
    data
  }
}