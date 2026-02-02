import { axiosInstance } from "@/lib/axiosInstance"

export const moreAboutQuizRequest = (id: number) => {
  return axiosInstance.get(`api/quizzes/${id}`)
}