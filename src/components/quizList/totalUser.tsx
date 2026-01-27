import type { quizListType } from "./quizlistType";

export default function TotalUser(quiz: quizListType) {
  return (
    <div>
      <p className="text-sm text-gray900 font-family-inter font-semibold">
        Total user
      </p>
      <p className="text-sm text-gray500 font-family-inter font-normal">
        {quiz.total_users}
      </p>
    </div>
  );
}
