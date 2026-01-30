import { useStart } from "@/hook";

import type { Answer, Question } from "./startQuizType";
import Timer from "./components/timer/timer";
import Title from "./components/title/title";

export default function StartQuiz() {
  const { data } = useStart();
  console.log(data?.data, "data quiz");
  return (
    <div>
      <Timer />
      <Title />
      {data?.data.questions.map((question: Question) => (
        <>
          <div className="flex flex-col px-4.5 mt-15">
            <div className="flex items-center gap-3">
              <p className="text-purple text-sm font-family-inter font-semibold">
                Question - 1
              </p>
              <div className="h-2.5 w-px bg-gray300"></div>
              <div className="flex items-center gap-1">
                <p className="text-pink text-sm font-family-inter font-semibold">
                  Points -{" "}
                </p>
                <p className="text-pink text-sm font-family-inter font-semibold">
                  {question.points}
                </p>
              </div>
            </div>
            <div>
              <h1 className="font-family-inter font-bold text-lg text-black pt-6">
                {question.title}
              </h1>
              {question.answers.map((answer: Answer) => (
                <div key={answer.id} className="mt-6 mb-4">
                  <label className="flex items-center justify-between gap-3 cursor-pointer border border-gray200 rounded-lg p-4">
                    <span className="text-gray500 font-family-inter font-medium text-base">
                      {answer.answer}
                    </span>
                    <input
                      type="checkbox"
                      name={`question-${question.id}`}
                      className="w-5 h-5 accent-purple rounded-full"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        </>
      ))}
    </div>
  );
}
