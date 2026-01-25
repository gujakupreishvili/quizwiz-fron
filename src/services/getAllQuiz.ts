import { axiosInstance } from "@/lib/axiosInstance";

export const getAllQuiz = (categories: number[]) => {
  return axiosInstance.get("api/quizzes", {
    params: {
      categories,
    },
  });
};
