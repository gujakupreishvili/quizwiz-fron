import type { quizListType } from "./quizlistType";

export default function TotalTime(quiz: quizListType) {
  return (
    <div>
      <p className="text-sm text-gray900 font-family-inter font-semibold">
        Total time
      </p>
      <p className="text-sm text-gray500 font-family-inter font-normal">
        {quiz.time_taken === null ? "N/A" : quiz.time_taken}
      </p>
    </div>
  );
}
