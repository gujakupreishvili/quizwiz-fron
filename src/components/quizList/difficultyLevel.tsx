import LevelIcon from "../Icons/levelIcon";
import type { quizListType } from "./quizlistType";

export default function DifficultyLevel(quiz: quizListType) {
  return (
    <div className="flex  items-center gap-3">
      <div
        style={{
          backgroundColor: `${quiz.difficulty_color}33`, 
        }}
        className="w-10 h-10 rounded-3xl flex items-center justify-center"
      >
        <LevelIcon color={quiz.difficulty_color} />
      </div>
      <div className="flex flex-col ">
        <p className="text-sm text-gray900 font-family-inter font-semibold">
          Difficulty level
        </p>
        <p className="text-sm text-gray500 font-family-inter font-normal">
          {quiz.difficulty}
        </p>
      </div>
    </div>
  );
}
