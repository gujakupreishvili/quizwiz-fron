import Timer from "./components/timer/timer";
import Title from "./components/title/title";
import { useQuizInput } from "./useQuizInput";
import FinishedQuiz from "@/modals/finishedQuiz/finishedQuiz";
import DesktopTimer from "./components/desktopTimer/desktopTimer";
import Questions from "./components/question/question";
export default function StartQuiz() {
  const {
    handleSubmit,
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
        timeFormatted={formatTime}
        currentQuestion={currentQuestionIndex + 1}
        totalQuestions={totalQuestions}
      />
      <Title />
      <div className="flex items-center w-full justify-between px-2">
       <Questions />
        <DesktopTimer
          handleSubmit={handleSubmit}
          timeFormatted={formatTime}
        />
      </div>
      {showModal && (
        <FinishedQuiz result={quizResult!} closeModal={closeModal} />
      )}
    </div>
  );
}
