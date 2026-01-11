import { Link } from "react-router-dom";
import Input from "../components/input/input";

export default function SignUp() {
  return (
    <div className=" hidden lg:flex items-center h-screen">
      <div className="bg-[#EAFAFE80] h-screen w-1/2">
        <img src="/signUpImg.svg" alt="" />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
        <p>back</p>
        <h1 className="text-[30px] font-extrabold font-family-raleway text-black mb-10">
          Create account
        </h1>
        <form
          action=""
          className="flex flex-col items-start  max-w-106.5 gap-6"
        >
          <Input label="Username" placeholder="Your username" type="text" />
          <Input label="Email" placeholder="Example@gmail.com" type="email" />
          <Input
            label="Create Password"
            placeholder="must be 3 characters"
            type="password"
            rightIcon={"/eyeIcon.svg"}
          />
          <Input
            label="Confirm password"
            placeholder="must be 3 characters"
            type="password"
            rightIcon={"/eyeIcon.svg"}
          />
        </form>
        <h3 className="mt-9.5">
          Already have an account?{" "}
          <Link to="/login">
            <span className="text-[#4B69FD]">Log in</span>
          </Link>
        </h3>
      </div>
    </div>
  );
}
