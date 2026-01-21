import { Link } from "react-router-dom";
import { EyeIcon, Input, SignUpImg } from "@/components";
import { UseSignUp } from "@/hook/authHook/useSignUp";


export default function SignUp() {
   const {handleSubmit,onSubmit,register, errors} = UseSignUp()
  return (
    <div className=" hidden lg:flex items-center h-screen">
      <div className="bg-signUpbgColor h-screen w-1/2">
       <SignUpImg />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
        <p>back</p>
        <h1 className="text-3xl font-extrabold font-family-raleway text-black mb-10">
          Create account
        </h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          action=""
          className="flex flex-col items-start  max-w-106.5 gap-6"
        >
          <Input
            register={register("name")}
            label="Username"
            placeholder="Your username"
            type="text"
            error={errors.name}
          />
          <Input
            register={register("email")}
            label="Email"
            placeholder="Example@gmail.com"
            type="email"
            error={errors.email}
          />
          <Input
            register={register("password")}
            label="Create Password"
            placeholder="must be 3 characters"
            type="password"
            rightIcon={EyeIcon}
            error={errors.password}
          />
          <Input
            register={register("confirmPassword")}
            label="Confirm password"
            placeholder="must be 3 characters"
            type="password"
            rightIcon={EyeIcon}
            error={errors.confirmPassword}
          />
          <button>Sig up</button>
        </form>
        <h3 className="mt-9.5">
          Already have an account?{" "}
          <Link to="/login">
            <span className="text-purple">Log in</span>
          </Link>
        </h3>
      </div>
    </div>
  );
}
