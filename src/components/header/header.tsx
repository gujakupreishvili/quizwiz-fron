import {
  HamburgerIcon,
  HeaderLogoIcon,
  Button,
  UserIcon,
  LogOut,
  SearchInput,
  ArrowRightIcon,
} from "@/components";
import { HeaderHamburgerModal } from "@/modals";
import { useHeaderLogic } from "./useheaderLogic";
import type { HeaderProps } from "./headertype";
import { Link } from "react-router-dom";
import { ROUTES } from "@/config";

export default function Header({ searchText, setSearchText }: HeaderProps) {
  const {
    checkHamburger,
    loggedIn,
    logoutOpen,
    handleLogoutToggle,
    setCheckHamburger,
    mobileSearchFocused,
    handleFocus,
    handleBlur,
    isListPage,
    isHomePage,
    location,
  } = useHeaderLogic();

  return (
    <>
      {checkHamburger && (
        <HeaderHamburgerModal setCheckHamburger={setCheckHamburger} />
      )}

      <div
        className={`flex items-center border-b border-gray px-4 py-5 lg:justify-between lg:px-24 ${
          mobileSearchFocused ? "justify-end" : "justify-between"
        }`}
      >
        <div
          className={`${
            mobileSearchFocused ? "hidden" : "flex"
          } lg:flex items-center gap-1 lg:gap-15`}
        >
          <Link to={ROUTES.HOME}>
            <HeaderLogoIcon />
          </Link>
          <Link
            to={ROUTES.LIST}
            className="hidden lg:flex items-center cursor-pointer text-darkSlate font-family-inter font-semibold text-sm"
          >
            {isListPage && (
              <div className="w-2 h-2 rounded-sm bg-blue500 mr-2.5"></div>
            )}
            Quizzes
          </Link>
        </div>
        <div
          className={`flex items-center gap-3 ${
            mobileSearchFocused ? "w-full" : ""
          }`}
        >
          {!isHomePage && (
            <div
              className={`flex items-center ${
                mobileSearchFocused ? "w-full" : ""
              }`}
            >
              <SearchInput
                searchText={searchText}
                setSearchText={setSearchText}
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
            </div>
          )}

          <div
            className={`lg:hidden ${mobileSearchFocused ? "hidden" : "flex"}`}
          >
            <Button
              type="button"
              icon={HamburgerIcon}
              onClick={() => setCheckHamburger((prev) => !prev)}
            />
          </div>

          {!loggedIn ? (
            <div className="hidden lg:flex items-center gap-2.5">
              <Link to={ROUTES.SIGNUP} state={{ from: location }}>
                <Button
                  type="button"
                  text="Sign up"
                  className="bg-black text-white py-3 px-7 rounded-sm font-family-raleway font-bold border border-transparent hover:text-black hover:bg-white hover:border-black duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0px_black] hover:rounded-lg active:translate-x-0 active:translate-y-0"
                />
              </Link>
              <div className="flex items-center group">
                <Link to={ROUTES.LOGIN} state={{ from: location }}>
                  <Button
                    type="button"
                    text="Log in"
                    className="text-purple font-family-raleway font-bold pl-7 pr-2"
                  />
                </Link>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRightIcon />
                </div>
              </div>
            </div>
          ) : (
            <div className="relative hidden lg:flex w-full">
              <button onClick={handleLogoutToggle}>
                <UserIcon className="w-4 h-4" />
              </button>
              {logoutOpen && <LogOut handleLgoutToogle={handleLogoutToggle} />}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
