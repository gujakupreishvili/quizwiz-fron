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

export default function QuizList() {
  const { searchText } = useOutletContext<{ searchText: string }>();
  const { data, isLoading } = useAllQuiz();
  const { filteredItems: quizzes, isEmpty } = useQuizSearchFilter(
    data?.data,
    searchText
  );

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
      <div className="flex flex-wrap justify-center gap-6 mt-3 lg:mt-12">
        {isEmpty ? (
          <p className="text-gray500 font-family-inter font-bold h-[70vh] flex items-center justify-center">Quiz Can not found</p>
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
                <p className="text-sm font-family-inter font-semibold text-purple pb-3">
                  {quiz.categories.map((res) => res)}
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
    </>
  );
}
