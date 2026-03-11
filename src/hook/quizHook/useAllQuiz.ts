import { useSearchParams } from "react-router-dom";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { getAllQuizRequest } from "@/services/getAllQuizRequest";
import { parseFiltersFromSearchParams } from "./useParseFiltersFromSearchParams";



export const useAllQuiz = () => {
  const [searchParams] = useSearchParams();

  const filters = useMemo(() => {
    return parseFiltersFromSearchParams(searchParams);
  }, [searchParams.toString()]);

  const {
    data,
    isLoading,
    isError,
    error,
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
    placeholderData: (previousData) => previousData,
  });

  const quizzes = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page) => page.data);
  }, [data]);

  const totalQuizzes = useMemo(() => {
    if (!data?.pages || data.pages.length === 0) return 0;
    return data.pages[0].meta?.total || 0;
  }, [data]);

  return {
    quizzes,
    isLoading,
    totalQuizzes,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
};