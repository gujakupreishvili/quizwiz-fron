import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getAllQuiz } from "@/services/getAllQuiz";

export const useAllQuiz = () => {
  const [searchParams] = useSearchParams();

  const categories =
    searchParams
      .get("categories")
      ?.split(",")
      .map(Number)
      .filter(Boolean) || [];

  const { isError, data, isLoading } = useQuery({
    queryKey: ["GetAllQuiz", categories],
    queryFn: () => getAllQuiz(categories),
  });

  return {
    isError,
    data,
    isLoading,
  };
};
