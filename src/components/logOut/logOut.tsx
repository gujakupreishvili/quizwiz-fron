import { LogOutIcon, UserIcon } from "@/components";
import type { logOutType } from "./logOuttype";
import { useAllLogOutLogic } from "./useAllLogoutlogic";

export default function LogOut({ handleLgoutToogle }: logOutType) {
  const { user, handleLogout } = useAllLogOutLogic(handleLgoutToogle);

  return (
    <div className="absolute border border-gray300 rounded-lg bg-white -bottom-35 px-4 py-8 z-50 -left-70 top-6 w-75  ">
      {!user ? (
        <p>You are not logged in</p>
      ) : (
        <>
          <div className="flex items-center gap-2 mb-3">
            <UserIcon className="w-4 h-4" />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex-col">
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray500">{user.email}</p>
            </div>
            <button onClick={handleLogout} className="hover:bg-gray300/50 rounded-4xl duration-200 cursor-pointer">
              <LogOutIcon />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
