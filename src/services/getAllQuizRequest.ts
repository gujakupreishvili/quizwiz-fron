import { axiosInstance } from "@/lib/axiosInstance";
import type { QuizFilterType } from "@/types";

export const getAllQuizRequest = (filters: QuizFilterType) => {
  return axiosInstance.get("api/quizzes", {
    params: filters,
  });
};