import Timer from "./components/timer/timer";
import Title from "./components/title/title";
import { useQuizInput } from "./useQuizInput";
import FinishedQuiz from "@/modals/finishedQuiz/finishedQuiz";
import DesktopTimer from "./components/desktopTimer/desktopTimer";
import Questions from "./components/question/question";
export default function StartQuiz() {
  const quiz = useQuizInput();

  return (
    <div>
      <Timer
        handleSubmit={quiz.handleSubmit}
        timeFormatted={quiz.formatTime}
        totalQuestions={quiz.totalQuestions}
        selectedAnswers={quiz.selectedAnswers}
        category={quiz.data?.data?.categories?.[0] || ""}
        questionCount={quiz.data?.data?.questions?.length || 0}
        totalPoints={quiz.data?.data?.questions?.reduce((sum: number, q: any) => sum + q.max_points, 0) || 0}
        plays={quiz.data?.data?.plays_count || 0}
        duration={quiz.data?.data?.duration || 0}
      />
      <Title />
      <div className="flex items-center w-full justify-between px-2">
        <Questions
          data={quiz.data?.data.questions || []}
          selectedAnswers={quiz.selectedAnswers}
          toggleAnswer={quiz.toggleAnswer}
        />
        <DesktopTimer
          handleSubmit={quiz.handleSubmit}
          timeFormatted={quiz.formatTime}
        />
      </div>
      {quiz.showModal && (
        <FinishedQuiz result={quiz.quizResult!} closeModal={quiz.closeModal} />
      )}
    </div>
  );
}
