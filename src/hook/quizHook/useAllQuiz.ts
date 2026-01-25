import { getAllQuiz } from "@/services/getAllQuiz";
import { useQuery } from "@tanstack/react-query";

export const useAllQuiz = () => {
  const { isError, data, isLoading } = useQuery({
    queryKey: ["GetAllQuiz"],
    queryFn: getAllQuiz,
  });

  return {
    isError,
    data,
    isLoading,
  };
};
