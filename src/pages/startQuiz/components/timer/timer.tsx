import { useState } from "react";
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
import TimerHover from "./timerHover";

export default function Timer({
  handleSubmit,
  timeFormatted,
  totalQuestions,
  selectedAnswers,
  category,
  questionCount,
  totalPoints,
  plays,
  duration,
}: TimerType) {
  const answeredCount = countAnsweredQuestions(selectedAnswers);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="mb-65.5 z-20 lg:hidden">
      <div className="flex fixed top-0 w-full bg-lightGray z-20 shadow-sm shadow-black flex-col px-5 gap-4 py-8">
        <div className="flex items-center w-full justify-between">
          <div className="flex flex-col gap-3 border border-gray300 rounded-lg py-2 px-4 h-15 w-[70%]">
            <p className="text-xs text-black font-family-raleway font-bold text-start">
              Timeline of Discoveries
            </p>
            <div className="flex items-center gap-3.25">
              <div
                className="relative"
                onMouseEnter={() => setHoveredIndex(0)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <PinIcon />
                {hoveredIndex === 0 && <TimerHover text={category} />}
              </div>
              <div className="h-3 w-px bg-gray300" />

              <div
                className="relative"
                onMouseEnter={() => setHoveredIndex(1)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <HashtagIcon />
                {hoveredIndex === 1 && (
                  <TimerHover text={`${questionCount} Questions`} />
                )}
              </div>
              <div className="h-3 w-px bg-gray300" />

              <div
                className="relative"
                onMouseEnter={() => setHoveredIndex(2)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <PointIcon />
                {hoveredIndex === 2 && (
                  <TimerHover text={`${totalPoints} Points`} />
                )}
              </div>
              <div className="h-3 w-px bg-gray300" />

              <div
                className="relative"
                onMouseEnter={() => setHoveredIndex(3)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <RocketIcon />
                {hoveredIndex === 3 && <TimerHover text={`${plays} Plays`} />}
              </div>
              <div className="h-3 w-px bg-gray300" />

              <div
                className="relative"
                onMouseEnter={() => setHoveredIndex(4)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <TimeIcon />
                {hoveredIndex === 4 && (
                  <TimerHover text={`${duration} Minutes`} />
                )}
              </div>
            </div>
          </div>
          <div className="flex w-[25%] flex-col border border-gray300 rounded-lg bg-lightGray py-3 px-4 h-16.5">
            <p className="text-xs text-black font-family-raleway font-bold pb-1.25">
              Question
            </p>
            <p className="text-green font-family-inter font-bold text-sm">
              {answeredCount}/{totalQuestions}
            </p>
          </div>
        </div>
        <div className="flex w-full justify-between">
          <Button
            onClick={handleSubmit}
            type="button"
            className="bg-purple text-white w-[70%] h-15 rounded-[0.625rem]"
            text="Submit"
          />
          <div className="flex w-[25%] flex-col border border-gray300 rounded-lg bg-lightGray py-3 px-4 h-15.5">
            <p className="text-xs text-black font-family-raleway font-bold">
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
