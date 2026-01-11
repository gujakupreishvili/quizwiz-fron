import { Link } from "react-router-dom";
import Input from "../components/input/input";

export default function Login() {
  return (
    <div className=" hidden lg:flex items-center h-screen">
      <div className="bg-[#FEF6E7] h-screen w-1/2 flex items-center justify-center">
        <img src="/LogInImg.svg" alt="" />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
        <p>back</p>
        <div className="flex items-center mb-10 gap-2">
          <h1 className="text-[30px] font-extrabold font-family-raleway text-black ">
            Hi, Welcome!
          </h1>
          <img src="/handimg.svg" alt="" />
        </div>
        <form
          action=""
          className="flex flex-col items-start  max-w-106.5 gap-6"
        >
          <Input label="Email" placeholder="Example@gmail.com" type="email" />
          <Input
            label="Create Password"
            placeholder="must be 3 characters"
            type="password"
            rightIcon={"/eyeIcon.svg"}
          />
          <div className="flex justify-between w-full">
            <p>Remember for 30 days</p>
            <p>Forgot Password?</p>
          </div>
        </form>
        <h3 className="mt-9.5">
          Already have an account?
          <Link to="/signUp">
            <span className="text-[#4B69FD]">Sign up</span>
          </Link>
        </h3>
      </div>
    </div>
  );
}
