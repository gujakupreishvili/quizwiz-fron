import { axiosInstance } from "@/lib/axiosInstance"
import type { QuizSubmitPayload } from "@/pages/startQuiz/startQuizType"

export const  sendQuizRequest = (id: number, payload: QuizSubmitPayload) => {
  return axiosInstance.post (`api/quizzes/${id}/submit`, payload)

}