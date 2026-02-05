import { Button, CancleIcon, HeaderLogoIcon, UserIcon } from "@/components";
import { useAllLogOutLogic } from "@/components/logOut/useAllLogoutlogic";
import { ROUTES } from "@/config";

import type { HeaderHamburgerModalPropsType } from "@/types";
import { Link } from "react-router-dom";

export default function HeaderHamburgerModal({
  setCheckHamburger,
}: HeaderHamburgerModalPropsType) {
  const { user, loggedIn, handleLogout } = useAllLogOutLogic(() =>
    setCheckHamburger(false)
  );
  return (
    <div className="absolute h-screen bg-black/8 backdrop-blur-xs w-full z-10">
      <div className="bg-white w-3/4 px-6 pt-6 pb-8 max-w-90 shadow-xs">
        <div className="flex items-center justify-between pb-5 border-b border-gray">
          <HeaderLogoIcon />
          <Button
            type="button"
            icon={CancleIcon}
            onClick={() => setCheckHamburger(false)}
          />
        </div>

        <Link
          to={ROUTES.LIST}
          className="py-5 border-b border-gray font-family-inter font-semibold text-gray900 text-lg"
        >
          Quizzes
        </Link>
        {loggedIn ? (
          <>
            <div className="flex my-5 items-center border-b border-gray300 pb-5 gap-3">
              <div className="border w-15.75 h-15.75 rounded-4xl border-gray300 flex items-center justify-center">
                <UserIcon className="w-8 h-8" />
              </div>
              <div>
                <p className="font-semibold">{user?.name}</p>
                <p className="text-sm text-gray500">{user?.email}</p>
              </div>
            </div>

            <Button
              type="button"
              text="Log out"
              className="w-full bg-lightGray text-purple py-2 rounded-sm mt-6"
              onClick={handleLogout}
            />
          </>
        ) : (
          <>
            <Link to={ROUTES.SIGNUP}>
              <Button
                type="button"
                text="Sign up"
                className="w-full bg-black text-white text-sm font-family-raleway font-bold py-3 rounded-sm mt-5"
              />
            </Link>
            <Link to={ROUTES.LOGIN}>
              <Button
                type="button"
                text="Log in"
                className="w-full bg-lightGray text-purple py-2 rounded-sm mt-6"
              />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
