import { axiosInstance } from "@/lib/axiosInstance";

export const startQuizRequest = async (id: number) => {
  const res = await axiosInstance.get(`/api/startQuiz/${id}`);
  return res.data;
};
