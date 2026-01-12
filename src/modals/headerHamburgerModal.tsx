import headerlogo from "../assets/headerLogo.svg";
import Button from "../components/button/button";
import CancleIcon from "../components/Icons/cancleIcon";
import type { HeaderHamburgerModalPropsType } from "../types/headerHamburgerModalType";
export default function HeaderHamburgerModal({
  setCheckHamburger,
}: HeaderHamburgerModalPropsType) {
  return (
    <div className="absolute h-screen bg-black/8 backdrop-blur-xs w-full ">
      <div className="bg-white w-3/4 px-6 pt-6 pb-8 max-w-90 shadow-xs">
        <div className="flex items-center justify-between pb-5 border-b border-gray  ">
          <img src={headerlogo} alt="headerLogo" />
          <Button  icon={CancleIcon}  onClick={() => setCheckHamburger(false)}/>
        </div>
        <p className="py-5 border-b border-gray font-family-inter font-semibold text-gray900 text-lg">
          Quizzes
        </p>
        <Button
          text="Sign up"
          className="w-full bg-black text-white text-sm font-family-raleway font-bold py-3 rounded-sm mt-5"
        />
        <Button
          text="Log in"
          className="w-full bg-lightGray text-purple py-2 rounded-sm mt-6"
        />
      </div>
    </div>
  );
}
