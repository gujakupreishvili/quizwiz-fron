import { Footer, Header } from "@/components";
import { Outlet } from "react-router-dom";

export default function Mainlayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
