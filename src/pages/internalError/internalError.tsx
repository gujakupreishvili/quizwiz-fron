import { BackIcon, InternalErrorIcon } from "@/components";
import { ROUTES } from "@/config";
import { Link } from "react-router-dom";

export default function InternalError() {
  return (
    <div className=" flex flex-col justify-center items-center py-10">
      <h1 className="text-4xl lg:text-[64px] text-black font-family-raleway font-extrabold pb-4 text-center">
      Internal server <br className="lg:hidden" /> error!
      </h1>
      <p className="font-family-raleway font-black text-black text-lg pb-8">
        Error 500
      </p>
      <InternalErrorIcon className="w-74.75 h-59.75 lg:w-107.75 lg:h-86.5" />
      <Link to={ROUTES.HOME} className="flex items-center gap-4 pt-8">
        <BackIcon />
        <p className="text-lg font-family-inter font-normal text-purple">
          Go Home
        </p>
      </Link>
    </div>
  );
}
