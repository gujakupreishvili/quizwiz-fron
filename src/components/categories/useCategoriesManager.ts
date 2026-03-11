import { useAllCategories } from "@/hook";
import { useCategoriesSelect } from "./useCategoriesSelect";
import { useWindowCheck } from "./useWindowCheck";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { getAllLevelsRequest } from "@/services/getAllLevelsRequest";

export const useCategoriesManager = () => {
  const { data } = useAllCategories();
  const categoriesHook = useCategoriesSelect();
  const windowHook = useWindowCheck();

  const queryClient = useQueryClient();

  useEffect(() => {
    queryClient.prefetchQuery({
      queryKey: ["GetAllLevels"],
      queryFn: getAllLevelsRequest,
    });
  }, []);
  

  return {
    data,
    ...categoriesHook,
    ...windowHook,
  };
};
