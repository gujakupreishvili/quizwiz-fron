import { getAllCategoriesRequest } from "@/services/getAllCategoriesRequest";
import { useQuery } from "@tanstack/react-query";

export const useAllCategories = () => {
  const { data, isError, isLoading } = useQuery({
    queryKey: ["GetAllCategories"],
    queryFn: getAllCategoriesRequest,
  });

  return {
    data,
    isError,
    isLoading,
  };
};
