import logo from "../../assets/headerLogo.svg";
import searchIcon from "../../assets/Icons/searchIcon.svg";
import hamburgerIcon from "../../assets/Icons/hamburgerIcon.svg";
import { useState } from "react";
import HeaderHamburgerModal from "../../modals/headerHamburgerModal";
import Button from "../button/button";

export default function Header() {
  const [checkHamburger, setCheckHamburger] = useState(false);
  return (
    <>
      {checkHamburger && (
        <HeaderHamburgerModal setCheckHamburger={setCheckHamburger} />
      )}
      <div className="flex items-center justify-between border-b border-gray px-4 py-5 lg:px-24">
        <div className="flex items-center gap-1 lg:gap-15">
          <img src={logo} alt="logo" />
          <p className="hidden lg:flex text-darkSlate font-family-inter font-semibold text-[14px]">
            Quizzes
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <img src={searchIcon} alt="searchIcon" />
            <input type="text" placeholder="Search" className="w-20" />
          </div>
          <img
            onClick={() => setCheckHamburger(true)}
            src={hamburgerIcon}
            alt="hamburgerIcon"
            className="lg:hidden"
          />
          <div className=" hidden lg:flex items-center gap-2.5">
            <Button text="Sign up" className="bg-black text-white py-3 px-7 rounded-sm font-family-raleway font-bold" />
            <Button text="Log in" className="text-purple font-family-raleway font-bold px-7" />
          </div>
        </div>
      </div>
    </>
  );
}
