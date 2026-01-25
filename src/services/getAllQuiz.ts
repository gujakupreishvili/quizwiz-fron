import { axiosInstance } from "@/lib/axiosInstance";

export const getAllQuiz = () => {
  return axiosInstance.get("api/quizzes");
};
