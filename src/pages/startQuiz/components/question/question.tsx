import InfoIcon from "@/components/Icons/infoIcon";
import type { questionProps } from "./questionType";
import { CustomCheckbox } from "@/components/customCheckbox/customCheckbox";

export default function Questions({
  data,
  selectedAnswers,
  toggleAnswer,
}: questionProps) {
  return (
    <div className="lg:flex flex-col w-full">
      {data.map((question, index) => (
        <div
          key={question.id}
          className="flex flex-col px-4.5 mt-15 lg:w-[67%]"
        >
          <div className="flex items-center gap-3">
            <p className="text-purple text-sm font-family-inter font-semibold">
              Question - {index + 1}
            </p>
            <div className="h-2.5 w-px bg-gray300"></div>
            <div className="flex items-center gap-1">
              <p className="text-pink text-sm font-family-inter font-semibold">
                Points - {question.points}
              </p>
            </div>
          </div>

          {question.points > 1 && (
            <div className="flex border-[0.03rem] border-green500 bg-green100 items-center px-4 py-2 gap-3 rounded-sm w-[90%] mt-5">
              <InfoIcon />
              <p className="text-green600 text-xs font-medium font-family-inter">
                YOU CAN SELECT {question.points} OPTIONS
              </p>
            </div>
          )}

          <h1 className="font-family-inter font-bold text-lg text-black pt-6">
            {question.title}
          </h1>

          {question.answers.map((answer) => (
            <div key={answer.id} className="mt-6 mb-4">
              <label
                className={`flex items-center justify-between gap-3 cursor-pointer border rounded-lg p-4 transition-colors ${
                  selectedAnswers[question.id]?.includes(answer.id)
                    ? "border-[#4B69FD]/40 bg-purple100"
                    : "border-gray200"
                }`}
              >
                <span
                  className={`font-family-inter font-medium text-base transition-colors ${
                    selectedAnswers[question.id]?.includes(answer.id)
                      ? "text-[#4B69FD]"
                      : "text-gray500"
                  }`}
                >
                  {answer.answer}
                </span>

                <CustomCheckbox
                  checked={
                    selectedAnswers[question.id]?.includes(answer.id) || false
                  }
                  onChange={() =>
                    toggleAnswer(question.id, answer.id, question.points)
                  }
                  variant="primary" 
                  name={`question-${question.id}`}
                />
              </label>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
