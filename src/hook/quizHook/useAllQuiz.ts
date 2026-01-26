import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { useMemo } from "react";
import { getAllQuizRequest } from "@/services/getAllQuizRequest";

export const useAllQuiz = () => {
  const [searchParams] = useSearchParams();

  const filters = useMemo(() => {
    const result: Record<string, string | number[] | boolean> = {};

    searchParams.forEach((value, key) => {
      if (key === "my_quizzes" || key === "not_completed") {
        result[key] = value === "true" || value === "1";
      } else if (key === "sort") {
        result[key] = value;
      } else if (key === "levels" || key === "categories") {
        const parsed = value.split(",").map(Number).filter(Boolean);
        if (parsed.length > 0) {
          result[key] = parsed;
        }
      }
    });

    return result;
  }, [searchParams]);

  const { isError, data, isLoading } = useQuery({
    queryKey: ["GetAllQuiz", searchParams.toString()],
    queryFn: () => getAllQuizRequest(filters),
  });

  return {
    isError,
    data,
    isLoading,
  };
};
