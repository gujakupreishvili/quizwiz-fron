import { useLogOut } from "@/hook/logOutHook/useLogOut";
import { useUserInfo } from "@/hook/Userinfo/useUserInfo";
import { logoutUser } from "@/utils/auth/auth";
import { useAuth } from "@/hook/authHook/useAuth";

export const useAllLogOutLogic = (onClose: () => void) => {
  const { mutate: logOut } = useLogOut();
  const { data } = useUserInfo();
  const isLoggedIn = useAuth(); 

  const handleLogout = () => {
    logOut(undefined, {
      onSuccess: () => {
        logoutUser();
        onClose();
      },
    });
  };

  return {
    user: data?.data,
    handleLogout,
    loggedIn: isLoggedIn,
  };
};