import { useAllCategories } from "@/hook";
import { useSearchFilter } from "@/hook/filterHook";
import type { CategoriesType } from "@/components/categories/categoriesType";

export const useFilteredCategories = (searchText: string) => {
  const { data, isLoading } = useAllCategories();

  const { filteredItems: categories, isEmpty } =
    useSearchFilter<CategoriesType>(data?.data, searchText);

  return {
    categories,
    isEmpty,
    isLoading,
  };
};
