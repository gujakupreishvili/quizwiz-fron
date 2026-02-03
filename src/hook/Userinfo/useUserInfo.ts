import { GET_USER_INFO } from "@/config/queryKeys";
import { UserRequest } from "@/services/UserRequest";
import { useQuery } from "@tanstack/react-query";

export const useUserInfo = () => {
  const { data, isLoading } = useQuery({
    queryKey: [GET_USER_INFO],
    queryFn: UserRequest,
  });
  return {
    data,
    isLoading,
  };
};
