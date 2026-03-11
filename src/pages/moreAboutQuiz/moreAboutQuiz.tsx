import { useAbout } from "@/hook/quizHook/useAbout";
import {
  ArrowIconLeft,
  Button,
  HashtagIcon,
  PointIcon,
  RocketIcon,
  TimeIcon,
} from "@/components";
import SimilarQuiz from "@/components/similarQuiz/similarQuiz";
import { Link } from "react-router-dom";


export default function MoreAboutQuiz() {
  const { data, isLoading , navigate } = useAbout();

  return (
    <>
      {isLoading ? (
        <p className="w-full h-screen flex  items-center justify-center">
          Loading ...
        </p>
      ) : (
        <>
          <div
            onClick={() => navigate(-1)}
            className="px-24 hidden lg:flex gap-2 items-center py-6 "
          >
            <div className="flex items-center gap-2 cursor-pointer">
            <ArrowIconLeft />
            <p className="text-sm text-gray500 font-family-inter font-medium ">
              back
            </p>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row lg:px-24 ">
            <div className="flex flex-col px-4 lg:flex-row w-full lg:w-[80%] lg:gap-4 ">
              <div className="w-full">
                <div className="flex items-center gap-2 pb-4 pt-6 text-sm font-family-inter font-semibold text-purple lg:hidden ">
                {data?.data?.categories.map((category: string, index: number) => (
                <div key={category} className="flex items-center gap-2">
                  {index > 0 && (
                    <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
                  )}
                  <p>{category}</p>
                </div>
              ))}
                </div>
                <h1 className="text-4xl text-black font-family-raleway font-bold pb-4">
                  {data?.data?.title}
                </h1>
                <div className="hidden lg:flex text-sm font-family-inter font-semibold text-purple pb-6 gap-2">
                {data?.data?.categories.map((category: string, index: number) => (
                <div key={category} className="flex items-center gap-2">
                  {index > 0 && (
                    <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
                  )}
                  <p>{category}</p>
                </div>
              ))}
                </div>
                {data?.data?.description}
                <img
                  src={data?.data?.image}
                  alt=""
                  className="w-full pt-4 pb-8 lg:hidden"
                />
                <div className="flex flex-col lg:flex-row lg:max-w-110 lg:items-center lg:justify-between lg:mt-8">
                  <div className="pb-3 border-b border-gray300 lg:border-0 lg:pb-0 ">
                    <div className="flex items-center gap-2 ">
                      <HashtagIcon />
                      <p className=" flex text-sm font-family-inter font-semibold text-gray500">
                        {data?.data?.question_count} Question
                      </p>
                    </div>
                  </div>
                  <div className="h-3 w-px bg-gray300 hidden lg:flex"></div>
                  <div className="py-3 border-b border-gray300 lg:border-0 lg:py-0 ">
                    <div className="flex items-center gap-2">
                      <PointIcon />
                      <p className="text-sm font-family-inter font-semibold text-gray500">
                        {data?.data?.total_score} Points
                      </p>
                    </div>
                  </div>
                  <div className="h-3 w-px bg-gray300 hidden lg:flex"></div>
                  <div className="py-3 border-b border-gray300 lg:border-0 lg:py-0 ">
                    <div className="flex items-center gap-2">
                      <RocketIcon />
                      <p className="text-sm font-family-inter font-semibold text-gray500">
                        {data?.data?.total_users} plays
                      </p>
                    </div>
                  </div>
                  <div className="h-3 w-px bg-gray300 hidden lg:flex"></div>
                  <div className="py-3 lg:py-0 ">
                    <div className="flex items-center gap-2">
                      <TimeIcon />
                      <p className="text-sm font-family-inter font-semibold text-gray500">
                        {data?.data?.duration}m
                      </p>
                    </div>
                  </div>
                </div>
                {data?.data?.status !== "Completed" && (
                  <Link to={`/start/${data?.data?.id}`}>
                    <Button
                      type="submit"
                      text="Start quiz"
                      className="bg-purple rounded-lg w-full text-white font-family-inter font-bold py-4 lg:py-3 mt-10 lg:max-w-83.5"
                    />
                  </Link>
                )}
              </div>
              <img
                src={data?.data?.image}
                className="max-w-75.5 max-h-70.75 h-auto w-[40%] rounded-2xl hidden lg:flex object-cover"
              />
            </div>
            <SimilarQuiz />
          </div>
        </>
      )}
    </>
  );
}
