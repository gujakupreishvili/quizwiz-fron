import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { useMemo } from "react";
import { getAllQuizRequest } from "@/services/getAllQuizRequest";
import type { FilterResult } from "./quizHookType";

export const useAllQuiz = () => {
  const [searchParams] = useSearchParams();

  const filters = useMemo(() => {
    const result: FilterResult = {};

    searchParams.forEach((value, key) => {
      switch (key) {
        case "my_quizzes":
        case "not_completed":
          result[key] = value === "true" || value === "1";
          break;

        case "sort":
          result[key] = value;
          break;

        case "levels":
        case "categories":
          const parsed = value.split(",").map(Number).filter(Boolean);
          if (parsed.length > 0) {
            result[key] = parsed;
          }
          break;

        default:
          break;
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
