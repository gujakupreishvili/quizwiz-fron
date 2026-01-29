import { Button, CancleIcon, HeaderLogoIcon, UserIcon } from "@/components";
import { useHeaderLogic } from "@/components/header/useheaderLogic";

import type { HeaderHamburgerModalPropsType } from "@/types";

export default function HeaderHamburgerModal({
  setCheckHamburger,
}: HeaderHamburgerModalPropsType) {
  const { loggedIn } = useHeaderLogic();
  return (
    <div className="absolute h-screen bg-black/8 backdrop-blur-xs w-full z-10 ">
      <div className="bg-white w-3/4 px-6 pt-6 pb-8 max-w-90 shadow-xs">
        <div className="flex items-center justify-between pb-5 border-b border-gray  ">
          <HeaderLogoIcon />
          <Button
            type="submit"
            icon={CancleIcon}
            onClick={() => setCheckHamburger(false)}
          />
        </div>
        <p className="py-5 border-b border-gray font-family-inter font-semibold text-gray900 text-lg">
          Quizzes
        </p>
        {loggedIn ? (
          <>
          <div className="flex my-5 items-cente border-b  border-gray300 pb-5">
            <div className="border w-10 h-8 rounded-2xl border-gray300 flex items-center justify-center bg-white ">
            <UserIcon />
            </div>
            <div className="w-full flex flex-col  items-center">
              <p>name</p>
              <p>USer@gmail.com</p>
            </div>
          </div>
          <Button type="submit" className="w-full bg-lightGray text-purple py-2 rounded-sm mt-6" text="Log out" />
          </>
        ) : (
          <>
            <Button
              type="submit"
              text="Sign up"
              className="w-full bg-black text-white text-sm font-family-raleway font-bold py-3 rounded-sm mt-5"
            />
            <Button
              type="submit"
              text="Log in"
              className="w-full bg-lightGray text-purple py-2 rounded-sm mt-6"
            />
          </>
        )}
      </div>
    </div>
  );
}
