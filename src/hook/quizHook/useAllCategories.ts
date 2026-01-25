import { getAllCategories } from "@/services/getAllCategories";
import { useQuery } from "@tanstack/react-query";

export const useAllCategories = () => {
  const { data, isError, isLoading } = useQuery({
    queryKey: ["GetAllCategories"],
    queryFn: getAllCategories,
  });

  return {
    data,
    isError,
    isLoading,
  };
};
