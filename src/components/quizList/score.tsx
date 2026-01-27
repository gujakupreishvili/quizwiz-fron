import type { quizListType } from "./quizlistType";
import { DiplomaIcon } from "@/components";

export default function Score(quiz: quizListType) {
  return (
    <div className="flex  items-center gap-3">
      <div className="bg-red50 w-10 h-10 rounded-3xl flex items-center justify-center">
        <DiplomaIcon />
      </div>
      <div className="flex flex-col ">
        <p className="text-sm text-gray900 font-family-inter font-semibold">
          Points
        </p>
        <p className="text-sm text-gray500 font-family-inter font-normal">
          {quiz.score}
        </p>
      </div>
    </div>
  );
}
