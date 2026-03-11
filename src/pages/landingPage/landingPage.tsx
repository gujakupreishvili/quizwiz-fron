import { ArrowLinkIcon, BlackBall, QuizWizIcon, WomenIcon } from "@/components";
import { useGetQuizadnDiffernetlength } from "./useGetQuizandDifferentlength";

export default function LandingPage() {
  const{totalQuizzes ,data} = useGetQuizadnDiffernetlength()
  return (
    <div>
      <div className="flex flex-col pl-[12%] lg:pl-23 items-start mb-30 lg:mb-40">
        <QuizWizIcon className="w-75.75 lg:w-164.25" />
        <h3 className="text-gray500 font-family-raleway font-semibold text-lg lg:text-3xl">
          Play with us, Explore with us
        </h3>
      </div>
      <div className="relative ">
        <div className="flex flex-col items-center justify-center ">
          <div className="w-full h-75 bg-black rounded-tl-[12.5rem] rounded-tr-[12.5rem] relative lg:hidden">
            <WomenIcon className="absolute left-1/2 -top-3.75 -translate-x-1/2 -translate-y-1/2 w-75" />
            <p className="font-family-inter font-semibold  text-white absolute left-12.5 bottom-10  leading-11  text-4xl  text-start  ">
              Our mission <br /> is to <br /> entertain <br /> & educate.
            </p>
          </div>
          <WomenIcon className="absolute hidden lg:flex -top-87.5 right-20 z-30 w-164 h-85.75" />
          <div className=" absolute right-0 h-188 -top-32 overflow-y-hidden hidden lg:flex">
            <BlackBall />
            <p className="font-family-inter font-semibold  text-white absolute z-10   top-60  leading-28 left-[20%]  text-8xl  text-start  ">
              Our mission is <br /> to entertain <br /> & educate.
            </p>
          </div>
          <div className="flex flex-col w-full">
            <div className="bg-orange w-full">
              <div className="flex flex-col px-[15%] lg:px-[5%]  py-18">
                <h3 className="text-[5rem] font-family-raleway font-black text-white">
                  {totalQuizzes}+{" "}
                </h3>
                <p className="flex underline lg:no-underline text-white font-black font-family-raleway text-5xl items-center gap-5">
                  Quiz games{" "}
                  <span className="lg:hidden">
                    <ArrowLinkIcon />
                  </span>
                </p>
              </div>
            </div>
            <div className="bg-blue500 w-full">
              <div className="flex flex-col px-[15%] lg:px-[5%]  py-18">
                <h3 className="text-[5rem] font-family-raleway font-black text-white">
                  {data?.data.length}+{" "}
                </h3>
                <p className="flex underline lg:no-underline text-white font-black font-family-raleway text-5xl items-center gap-5">
                  Different <br className="lg:hidden" /> genre{" "}
                  <span className="lg:hidden">
                    <ArrowLinkIcon />
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
