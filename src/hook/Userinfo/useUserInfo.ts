import { GET_USER_INFO_QUERY_KEY } from "@/config/queryKeys";
import { UserRequest } from "@/services/UserRequest";
import { useQuery } from "@tanstack/react-query";

export const useUserInfo = () => {
  const { data, isLoading } = useQuery({
    queryKey: [GET_USER_INFO_QUERY_KEY],
    queryFn: UserRequest,
    staleTime: Infinity, 
  });
  return {
    data,
    isLoading,
  };
};
