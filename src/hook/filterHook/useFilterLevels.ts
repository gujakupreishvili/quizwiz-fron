import { useSearchFilter } from "@/hook/filterHook";
import { useAllLevels } from "../quizHook/useAllLevels";
import type { LevelsType } from "@/types";

export const useFilteredLevels = (searchText: string) => {
  const { data, isLoading } = useAllLevels();

  const { filteredItems: levels, isEmpty } = useSearchFilter<LevelsType>(
    data?.data,
    searchText
  );

  return {
    levels,
    isEmpty,
    isLoading,
  };
};
