import { useAllQuiz } from "@/hook/quizHook/useAllQuiz";
import type { quizListType } from "./quizlistType";
import TotalTime from "./totalTime";
import TotalUser from "./totalUser";
import DifficultyLevel from "./difficultyLevel";
import Score from "./score";
import Completed from "./completed";
import { Categories } from "../categories";
import { Link, useOutletContext } from "react-router-dom";
import { useQuizSearchFilter } from "@/hook/filterHook/useQuizSearchFilter";
import { Button, LoadMoreIcon } from "@/components";
import { useNavigate } from "react-router-dom";
import { handleAxiosError } from "@/utils/handleError/handleError";

export default function QuizList() {
  const navigate = useNavigate();
  const { searchText } = useOutletContext<{ searchText: string }>();
  const {
    quizzes: allQuizzes,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    error,
  } = useAllQuiz();
  const { filteredItems: quizzes, isEmpty } = useQuizSearchFilter(
    allQuizzes,
    searchText
  );

  if (error) {
    handleAxiosError(error, navigate);
    return null;
  }

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        Loading...
      </div>
    );
  }
  return (
    <>
      <Categories />
      <div className="flex flex-col justify-center items-center ">
        <div className="flex flex-wrap justify-center gap-6 mt-3 lg:mt-12 xl:px-14">
          {isEmpty ? (
            <p className="text-gray500 font-family-inter font-bold h-[70vh] flex items-center justify-center">
              Quiz Can not found
            </p>
          ) : (
            quizzes.map((quiz: quizListType) => (
              <Link
                to={`/about/${quiz.id}`}
                key={quiz.id}
                className=" shadow-soft mt-3 w-[93%] max-w-98.5 flex flex-col items-center"
              >
                <img
                  className="w-86.5 h-60 object-cover mt-6"
                  src={quiz.image}
                  alt="Quiz image"
                />
                <div className="flex flex-col px-7 py-8">
                  <p className="text-sm font-family-inter flex items-center gap-2 font-semibold text-purple pb-3">
                    {quiz.categories.map((res, index) => (
                      <span key={index} className="flex items-center gap-2">
                        {res}
                        {index < quiz.categories.length - 1 && (
                          <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                        )}
                      </span>
                    ))}
                  </p>
                  <h2 className="text-2xl font-family-inter font-semibold text-gray900">
                    {quiz.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-6 mt-5">
                    <Completed {...quiz} />
                    <TotalTime {...quiz} />
                    <TotalUser {...quiz} />
                    <DifficultyLevel {...quiz} />
                    {quiz.score !== null && <Score {...quiz} />}
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
        {hasNextPage && !isEmpty && (
          <div className="flex justify-center">
            <Button
              type="button"
              icon={LoadMoreIcon}
              text={isFetchingNextPage ? "..." : "Load more"}
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="text-purple flex bg-blue50 mt-12 border border-blue50 h-12 w-38 justify-center items-center shadow-2xs shadow-blue50 rounded-lg gap-2 text-lg font-family-inter font-semibold disabled:opacity-50 disabled:cursor-not-allowed mb-17"
            />
          </div>
        )}

        {!hasNextPage && quizzes.length > 0 && !isEmpty && (
          <p className="text-center text-gray-500 font-family-inter mt-8 mb-12">
            You have reached the end of the quiz list.
          </p>
        )}
      </div>
    </>
  );
}
