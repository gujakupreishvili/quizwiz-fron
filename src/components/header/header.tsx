import {
  HamburgerIcon,
  SearchIcon,
  HeaderLogoIcon,
  Button,
  UserIcon,
  LogOutIcon,
} from "@/components";
import { HeaderHamburgerModal } from "@/modals";
import { useHeaderLogic } from "./useheaderLogic";

interface HeaderProps {
  searchText: string;
  setSearchText: (text: string) => void;
}

export default function Header({ searchText, setSearchText }: HeaderProps) {
  const {
    checkHamburger,
    loggedIn,
    logout,
    handleLgoutToogle,
    setCheckHamburger,
  } = useHeaderLogic();
  return (
    <>
      {checkHamburger && (
        <HeaderHamburgerModal setCheckHamburger={setCheckHamburger} />
      )}
      <div className="flex items-center justify-between border-b border-gray px-4 py-5 lg:px-24">
        <div className="flex items-center gap-1 lg:gap-15">
          <HeaderLogoIcon />
          <p className="hidden lg:flex text-darkSlate font-family-inter font-semibold text-sm">
            Quizzes
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search"
              className="w-20"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
          <div className="flex lg:hidden">
            <Button
              type="button"
              icon={HamburgerIcon}
              onClick={() => setCheckHamburger((prev) => !prev)}
            />
          </div>
          {loggedIn ? (
            <div
              onClick={handleLgoutToogle}
              className=" relative hidden w-8 h-8 rounded-2xl border border-gray300 lg:flex items-center justify-center"
            >
              <UserIcon />
              {logout && (
                <div className="absolute border border-gray300 rounded-lg bg-white -bottom-35 px-4 py-8 z-10 -left-50">
                  <UserIcon />
                  <p>name</p>
                  <div className="w-full flex gap-21 items-center">
                    <h1>email@gmail.com</h1>
                    <LogOutIcon />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className=" hidden lg:flex items-center gap-2.5">
              <Button
                type="button"
                text="Sign up"
                className="bg-black text-white py-3 px-7 rounded-sm font-family-raleway font-bold"
              />
              <Button
                type="button"
                text="Log in"
                className="text-purple font-family-raleway font-bold px-7"
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
