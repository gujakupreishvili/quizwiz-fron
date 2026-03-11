import { useContact } from "@/hook";
import { HeaderLogoIcon } from "../Icons";
import type { footerType } from "./footerType";
import { Link } from "react-router-dom";
import { ROUTES } from "@/config";

export default function Footer() {
  const {data}= useContact()
  return (
    <>
    <footer className="px-[12%] py-6 border-t  border-gray300 lg:flex lg:gap-28 lg:px-24">
      <Link to={ROUTES.HOME}  className="block w-full lg:w-auto lg:border-0 border-b border-gray-200 pb-6  lg:py-12 ">
      <HeaderLogoIcon />
      </Link>
      <div className="flex flex-col fle-col pt-6 lg:pt-12 gap-4">
        <p className="text-gray900 font-family-inter font-semibold  text-sm">Content</p>
        <Link to={ROUTES.LIST} className="text-gray500 font-family-inter font-semibold text-xs">Quizzes</Link>
      </div>
      <div className="flex flex-col fle-col pt-10 lg:py-12  gap-4">
        <h3 className="text-gray900 font-family-inter font-semibold  text-sm">Contact us</h3>
        {data?.data.map((res : footerType) => (
          <>
          <p className="text-gray500 font-family-inter font-semibold text-xs">Email: {res.email}</p>
          <p className="text-gray500 font-family-inter font-semibold text-xs">Tel: +{res.phone}</p>
          </>
        ))}
      </div>

      <div className="flex flex-col fle-col pt-10 lg:py-12  gap-4">
        <h3 className="text-gray900 font-family-inter font-semibold  text-sm">Social media</h3>
       {data?.data.map((res: footerType) => res.social_media.map((social)=>(
        <>
        <a href={social.link} target="_blank"  className="text-gray500 font-family-inter font-semibold text-xs">{social.platform}</a>
        </>
       )))}
      </div>
    </footer>
      <p className="py-6 border-y  lg:border-y-0 lg:border-t  border-gray300 mt-6  px-[15%] text-gray500 font-family-inter font-medium text-xs w-full   lg:flex lg:justify-end lg:px-24 ">© 2024 QW. All rights reserved</p>
    </>
  )
}
