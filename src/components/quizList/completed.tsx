import { BadgeIcon, LampIcon } from "../Icons";
import type { quizListType } from "./quizlistType";

export default function Completed(quiz: quizListType) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`${
          quiz.status === "Completed" ? "bg-green-200" : "bg-lightGray"
        } w-10 h-10 rounded-3xl flex items-center justify-center`}
      >
        {quiz.status === "Completed" ? <BadgeIcon /> : <LampIcon />}
      </div>
      <div className="flex flex-col ">
        <p className="text-sm text-gray900 font-family-inter font-semibold">
          {quiz.status}
        </p>
        <p className="text-sm text-gray500 font-family-inter font-normal">
          {quiz.status === "Completed" ? quiz.completed_at : "Date,Time"}
        </p>
      </div>
    </div>
  );
}
