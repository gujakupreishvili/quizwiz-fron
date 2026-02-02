import { useAbout } from "@/hook/quizHook/useAbout";
import type { moreAboutQuizType } from "@/pages/moreAboutQuiz/moreAboutQuiztype";
import { LampIcon } from "@/components";
import { Link } from "react-router-dom";

export default function SimilarQuiz() {
  const { data } = useAbout();
  console.log(data,"similar QUiizz")
  return (
    <div className="flex flex-col mx-4 gap-5 lg:w-[40%] lg:h-screen lg:overflow-y-auto">
      <p className="text-sm text-gray500 font-bold font-family-inter pt-25 px-3  lg:hidden">
        Similar quizzes
      </p>
      {data?.data.similar_quizzes.map((quiz: moreAboutQuizType) => (
        <Link
          to={`/about/${quiz.id}`}
          key={quiz.id}
          className="bg-gray400 border border-gray300 rounded-[0.625rem] flex flex-col max-w-98.75 "
        >
          <img
            src={quiz.image}
            alt="similar quiz"
            className="p-5 max-h-60 object-cover"
          />
          <div className="px-5 flex items-center gap-2 pb-3">
            {quiz.categories.map((res) => (
              <p className="text-sm font-family-inter font-semibold text-purple">
                {res}
              </p>
            ))}
          </div>
          <h1 className="px-5 pb-5 font-family-inter font-semibold text-gray900 text-2xl">{quiz.title}</h1>
          <div className="flex flex-wrap items-center gap-3 px-3 pb-8 ">
            <div className="flex items-center gap-3">
              <div className="bg-lightGray w-10 h-10 rounded-3xl flex items-center justify-center">
                <LampIcon />
              </div>
              <div className="flex flex-col ">
                <p className="text-xs text-gray900 font-family-inter font-semibold">
                  {quiz.status}
                </p>
                <p className="text-xs text-gray500 font-family-inter font-normal">
                  {quiz.status === "Completed" ? "" : "Date,Time"}
                </p>
              </div>
            </div>
            <div className="flex flex-col">
              <p className="text-xs text-gray900 font-family-inter font-semibold">
                ToTal Time
              </p>
              <p className="text-xs text-gray500 font-family-inter font-normal">
                N/A
              </p>
            </div>
            <div>
              <p className="text-xs text-gray900 font-family-inter font-semibold">
                Total users
              </p>
              <p className="text-xs text-gray500 font-family-inter font-normal">
                {quiz.total_users}
              </p>
            </div>
            <div className="flex  items-center gap-3">
              <div className="bg-purple50 w-10 h-10 rounded-3xl flex items-center justify-center"></div>
              <div className="flex flex-col ">
                <p className="text-xs text-gray900 font-family-inter font-semibold">
                  Difficulty level
                </p>
                <p className="text-xs text-gray500 font-family-inter font-normal">
                  {quiz.difficulty}
                </p>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
