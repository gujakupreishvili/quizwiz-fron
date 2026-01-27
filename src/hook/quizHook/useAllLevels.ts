import { getAllLevelsRequest } from "@/services/getAllLevelsRequest";
import { useQuery } from "@tanstack/react-query";

export const useAllLevels = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["GetAllLevels"],
    queryFn: getAllLevelsRequest,
  });
  return {
    data,
    isLoading,
  };
};
