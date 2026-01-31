import type { TimerType } from "@/pages/startQuiz/components/timer/timerType";
import { Button } from "@/components";

export default function DesktopTimer({handleSubmit,  timeFormatted}: TimerType) {
  return (
    <div className="hidden border border-gray300 bg-white shadow-soft shadow-gray100 w-[25%] rounded-lg h-55 lg:flex flex-col justify-between items-center px-11 pb-8 fixed right-23.75 top-[20%]">
      <p className="border border-gray200 mt-[-24px] w-[128px] h-[48px] rounded-lg flex items-center justify-center z-30 bg-white">Timer</p>

      <p className="text-[60px]  text-gray-600 font-family-inter font-semibold lg:font-normal">
        {timeFormatted}
      </p>
      <Button className="w-full bg-purple h-12 rounded-lg text-white font-family-inter  text-lg " type="button" onClick={handleSubmit} text="Submit" />
    </div>
  );
}
