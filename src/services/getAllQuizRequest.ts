import { axiosInstance } from "@/lib/axiosInstance";
import type { QuizFilterType } from "@/types";

export const getAllQuizRequest = (filters: QuizFilterType, page: number = 1) => {
  return axiosInstance.get("api/quizzes", {
    params: {
      ...filters,
      page,
    },
  });
};