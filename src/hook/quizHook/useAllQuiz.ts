import { useSearchParams } from "react-router-dom";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { getAllQuizRequest } from "@/services/getAllQuizRequest";
import type { FilterResult } from "./quizHookType";

export const useAllQuiz = () => {
  const [searchParams] = useSearchParams();
  const filters = useMemo<FilterResult>(() => {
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
        case "categories": {
          const parsed = value
            .split(",")
            .map(Number)
            .filter(Boolean);

          if (parsed.length > 0) {
            result[key] = parsed;
          }
          break;
        }

        default:
          break;
      }
    });

    return result;
  }, [searchParams.toString()]); 

 
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["GetAllQuiz", filters],
    initialPageParam: 1,

    queryFn: async ({ pageParam }) => {
      const response = await getAllQuizRequest(filters, pageParam);
      return response.data; 
    },

    getNextPageParam: (lastPage) => {
      const meta = lastPage?.meta;

      if (!meta) return undefined;

      return meta.current_page < meta.last_page
        ? meta.current_page + 1
        : undefined;
    },
  });

  const quizzes = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page) => page.data);
  }, [data]);

  return {
    quizzes,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
};
