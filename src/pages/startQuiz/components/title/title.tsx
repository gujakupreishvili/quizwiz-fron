import {
  HashtagIcon,
  PinIcon,
  PointIcon,
  RocketIcon,
  TimeIcon,
} from "@/components";
import { useStart } from "@/hook";
import React from "react";

export default function Title() {
  const { data } = useStart();
  return (
    <div className="flex flex-col items-center px-[15%] gap-8 mt-2">
      <h1 className="text-4xl font-family-raleway font-bold">
        {data?.data.title}
      </h1>
      <div className="flex flex-wrap items-center gap-4 justify-center">
        <div className="flex items-center gap-2">
          <PinIcon />
          {data?.data.categories.map((category: string, index: number) => (
            <React.Fragment key={category}>
              <p key={category} className="text-gray500">
                {category}
              </p>
              {index < data.data.categories.length - 1 && (
                <div className="w-1 h-1 rounded-full bg-gray-300"></div>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="h-3 w-px bg-gray300  "></div>
        <div className="flex items-center gap-2 ">
          <HashtagIcon />
          <p className=" flex text-sm font-family-inter font-semibold text-gray500">
            {data?.data?.question_count} Question
          </p>
        </div>
        <div className="h-3 w-px bg-gray300 "></div>

        <div className="flex items-center gap-2">
          <RocketIcon />
          <p className="text-sm font-family-inter font-semibold text-gray500">
            {data?.data?.total_users} plays
          </p>
        </div>
        <div className="h-3 w-px bg-gray300  "></div>
        <div className="flex items-center gap-2">
          <TimeIcon />
          <p className="text-sm font-family-inter font-semibold text-gray500">
            {data?.data?.duration}m
          </p>
        </div>
        <div className="h-3 w-px bg-gray300  "></div>
        <div className="flex items-center gap-2">
          <PointIcon />
          <p className="text-sm font-family-inter font-semibold text-gray500">
            {data?.data?.total_score} Points
          </p>
        </div>
      </div>
    </div>
  );
}
