import { useFilter, useFilterInput } from "@/hook/filterHook";

export const useFilterModalManager = () => {
  const filterHook = useFilter();
  const searchHook = useFilterInput();

  return {
    ...filterHook,
    ...searchHook,
  };
};
