import { useMemo } from "react";
import type { quizListType } from "@/components/quizList/quizlistType";

export const useQuizSearchFilter = (
  items: quizListType[] | undefined,
  searchText: string
) => {
  const filteredItems = useMemo(() => {
    if (!items) return [];
    if (!searchText) return items;

    const text = searchText.toLowerCase();

    return items.filter((quiz) =>
      quiz.title.toLowerCase().includes(text)
    );
  }, [items, searchText]);

  const isEmpty = filteredItems.length === 0;

  return { filteredItems, isEmpty };
};
