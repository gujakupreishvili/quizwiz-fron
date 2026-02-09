import { Button } from "@/components";
import {
  HashtagIcon,
  PinIcon,
  PointIcon,
  RocketIcon,
  TimeIcon,
} from "@/components";
import type { TimerType } from "./timerType";
import { countAnsweredQuestions } from "./useAnsweredCount";

export default function Timer({ handleSubmit,  timeFormatted , totalQuestions, selectedAnswers   }: TimerType) {
  const answeredCount = countAnsweredQuestions(selectedAnswers);
  
  return (
    <div className="mb-65.5 z-20 lg:hidden ">
      <div className="flex fixed top-0 w-full bg-lightGray  z-20 shadow-sm shadwo-black flex-col px-5 gap-4 py-8 ">
        <div className="flex items-center w-full justify-between">
          <div className=" flex flex-col gap-3 border border-gray300  rounded-lg  py-2 px-4 h-15 w-[70%] ">
            <p className="text-xs text-black font-family-raleway  font-bold text-center">
              Timeline of Discoveries
            </p>
            <div className="flex items-center gap-3.25">
              <HashtagIcon />
              <div className="h-3 w-px bg-gray300 "></div>
              <PinIcon />
              <div className="h-3 w-px bg-gray300 "></div>
              <PointIcon />
              <div className="h-3 w-px bg-gray300 "></div>
              <RocketIcon />
              <div className="h-3 w-px bg-gray300 "></div>
              <TimeIcon />
            </div>
          </div>
          <div className="flex w-[25%] flex-col border border-gray300  rounded-lg bg-lightGray py-3 px-4 h-16.5">
            <p className="text-xs text-black font-family-raleway font-bold pb-1.25">
              Question
            </p>
            <p className="text-green font-family-inter text font-bold  text-sm">
            {answeredCount}/{totalQuestions}
            </p>
          </div>
        </div>
        <div className=" flex w-full justify-between">
          <Button
            onClick={handleSubmit}
            type="button"
            className="bg-purple text-white w-[70%] h-15 rounded-[0.625rem]"
            text="Submit"
          />
          <div className="flex w-[25%] flex-col border border-gray300  rounded-lg bg-lightGray py-3 px-4 h-15.5">
            <p className="text-xs text-black font-family-raleway font-bold ">
              Timer
            </p>
            <p className="text-5 text-gray-600 font-family-inter font-semibold">
            {timeFormatted}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
