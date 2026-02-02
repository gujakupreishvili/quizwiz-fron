import { Footer, Header } from "@/components";
import { useState } from "react";
import { Outlet } from "react-router-dom";

export default function Mainlayout() {
  const [searchText, setSearchText] = useState("");
  return (
    <>
      <Header searchText={searchText} setSearchText={setSearchText}  />
      <Outlet context={{ searchText }}  />
      <Footer />
    </>
  );
}
