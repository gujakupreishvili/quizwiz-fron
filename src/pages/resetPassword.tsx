import Input from '../components/input/input'

export default function ResetPassword() {
  return (
    <div className=" hidden lg:flex items-center h-screen">
    <div className="bg-[#FCE7F1] h-screen w-1/2 flex items-center justify-center">
      <img src="/forgotPasswordImg.svg" alt="" />
    </div>
    <div className="w-1/2 flex flex-col ml-13.25">
      <p>back</p>
      <div className="flex flex-col  mb-10 gap-2">
        <h1 className="text-[30px] font-extrabold font-family-raleway text-black ">
        Reset password
        </h1>
       <p>Please type something you’ll remember</p>
      </div>
      <form
        action=""
        className="flex flex-col items-start  max-w-106.5 gap-6"
      >
          <Input
            label="New Password"
            placeholder="must be 3 characters"
            type="password"
            rightIcon={"/eyeIcon.svg"}
          />
           <Input
            label="Confrim Password"
            placeholder="repaet password"
            type="password"
            rightIcon={"/eyeIcon.svg"}
          />
      </form>
    </div>
  </div>
  )
}
