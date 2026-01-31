import type { Answer, Question } from "./startQuizType";
import Timer from "./components/timer/timer";
import Title from "./components/title/title";
import InfoIcon from "@/components/Icons/infoIcon";
import { useQuizInput } from "./useQuizInput";
import FinishedQuiz from "@/modals/finishedQuiz/finishedQuiz";
import DesktopTimer from "./components/desktopTimer/desktopTimer";

export default function StartQuiz() {
  const {
    data,
    selectedAnswers,
    toggleAnswer,
    handleSubmit,
    timeRemaining,
    formatTime,
    currentQuestionIndex,
    totalQuestions,
    showModal,
    quizResult,
    closeModal,
  } = useQuizInput();
  return (
    <div>
      <Timer
        handleSubmit={handleSubmit}
        timeFormatted={formatTime(timeRemaining)}
        currentQuestion={currentQuestionIndex + 1}
        totalQuestions={totalQuestions}
      />
      <Title />
      <div className="flex items-center w-full justify-between px-2">
        <div className="lg:flex flex-col w-full">
        {data?.data.questions.map((question: Question) => (
          <div
            key={question.id}
            className="flex flex-col px-4.5 mt-15 lg:w-[67%]"
          >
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
            {question.points > 1 && (
              <div className="flex border-[0.5px] border-green500 bg-green100 items-center px-4 py-2 gap-3 rounded-sm w-[90%] mt-5">
                <InfoIcon />
                <p className="text-green600 text-xs font-medium font-family-inter">
                  YOU CAN SELECT {question.points} OPTIONS FROM QUESTIONS
                </p>
              </div>
            )}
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
                      checked={
                        selectedAnswers[question.id]?.includes(answer.id) ||
                        false
                      }
                      onChange={() =>
                        toggleAnswer(question.id, answer.id, question.points)
                      }
                      className="w-5 h-5 accent-purple rounded-full"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        ))}
        </div>
        <DesktopTimer
          handleSubmit={handleSubmit}
          timeFormatted={formatTime(timeRemaining)}
        />
      </div>
      {showModal && (
        <FinishedQuiz result={quizResult!} closeModal={closeModal} />
      )}
    </div>
  );
}
