import { useAllCategories } from "@/hook";
import { useCategoriesSelect } from "./useCategoriesSelect";
import { useWindowCheck } from "./useWindowCheck";

export const useCategoriesManager = () => {
  const { data } = useAllCategories();
  const categoriesHook = useCategoriesSelect();
  const windowHook = useWindowCheck();

  return {
    data,
    ...categoriesHook,
    ...windowHook,
  };
};
