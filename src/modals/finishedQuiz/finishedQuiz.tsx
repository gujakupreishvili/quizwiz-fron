import { Button, SuccessIcon } from "@/components";
import type { FinishedQuizProps,  } from "./finishedtype";
import { Link } from "react-router-dom";
import { ROUTES } from "@/config";
import { useFinishedQuiz } from "./useFinishdeQuiz";

export default function FinishedQuiz({result, closeModal }: FinishedQuizProps) {
  const {formatTime} = useFinishedQuiz()

  return (
    <div className="fixed h-full bg-veryDark backdrop-blur-xs w-full z-50 top-0 bottom-0 flex  items-center justify-center">
      <div className="bg-white w-[90%] max-w-100  flex flex-col justify-center items-center px-6  pt-11 rounded-xl ">
        <SuccessIcon />
        <h1 className="text-lg font-family-inter font-semibold text-gray900 mt-5 mb-2">
          Quiz finished
        </h1>
        <p className="text-sm font-family-inter font-medium text-gray500">
          your results
        </p>
        <div className="border-b border-gray300 w-full">
          <p className="text-sm font-family-inter font-medium text-black700 pb-1 mt-6">
            Quiz Name
          </p>
          <p className="text-sm font-family-inter font-medium text-black pb-3">
            {result.data?.quiz.title ?? ""}
          </p>
        </div>
        <div className="border-b border-gray300 w-full pt-3">
          <p className="text-sm font-family-inter font-medium text-black700 pb-1 ">
            Quiz Level
          </p>
          <p
            style={{ color: result.data?.quiz.difficulty_color  ?? ""}}
            className={`text-sm font-family-inter font-medium pb-3`}
          >
            {result.data?.quiz.difficulty ?? ""}
          </p>
        </div>

        <div className="border-b border-gray300 w-full pt-3">
          <p className="text-sm font-family-inter font-medium text-black700 pb-1 ">
            Time
          </p>
          <p className="text-sm font-family-inter font-medium text-black pb-3">
          {formatTime(result.data?.time_taken ?? 0)}
          </p>
        </div>
        <div className="border-b border-gray300 w-full pt-3">
          <p className="text-sm font-family-inter font-medium text-black700 pb-1 ">
            Mistak
          </p>
          <p className="text-sm font-family-inter font-medium text-red400 pb-3">
            {result.data?.wrong_count ?? ""} 
          </p>
        </div>
        <div className="  w-full pb-6 pt-3">
          <p className="text-sm font-family-inter font-medium text-black700 pb-1 ">
          Wright answers
          </p>
          <p className="text-sm font-family-inter font-medium text-green500 pb-3">
            {result.data?.score ?? ""} 
          </p>
        </div>
        <Link to={ROUTES.HOME} className="w-full">
        <Button  onClick={closeModal} type="button" className="bg-purple w-full text-white font-family-inter font-semibold rounded-lg h-11 mb-6 " text="Back to home"/>
        </Link>
      </div>
    </div>
  );
}
