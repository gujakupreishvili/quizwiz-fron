import { BackIcon } from "@/components";
import { ROUTES } from "@/config";
import { Link } from "react-router-dom";
import type { errorPageProps } from "./errorPagetype";



export default function ErrorPage({
  title,
  errorCode,
  icon: Icon,
}: errorPageProps) {
  return (
    <div className="flex flex-col justify-center items-center py-10">
      <h1 className="text-4xl lg:text-[4rem] text-black font-family-raleway font-extrabold pb-4 text-center">
        {title}
      </h1>

      <p className="font-family-raleway font-black text-black text-lg pb-8">
        {errorCode}
      </p>

      <Icon className=" w-80.5 h-62 lg:w-107.75 lg:h-86.5" />

      <Link to={ROUTES.HOME} className="flex items-center gap-4 pt-8">
        <BackIcon />
        <p className="text-lg font-family-inter font-normal text-purple">
          Go Home
        </p>
      </Link>
    </div>
  );
}