import { STORAGE_KEYS } from "@/config";
import { logOutRequest } from "@/services/logOutrequest"
import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify";

export const useLogOut = () => {
  return useMutation({
    mutationFn: logOutRequest,
    onSuccess: () => {
      localStorage.removeItem(STORAGE_KEYS.TOKEN)
      toast.success("Logout successful")
    },
    onError: (error) => {
      console.error("Logout error:", error);
    },
  });
};