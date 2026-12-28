import  InputProp from "./InputProp"
import  PasswordInput from "./PasswordInput"
import  CheckBoxComp from "./CheckBoxComp"
import { User, AtSign, Mail } from "lucide-react"

// <AtSign /> <Mail />
export default function SignUpForm()
{
    return (
        <form className="mx-auto mt-10 flex w-119 max-w-125 flex-col gap-6 px-4">
            <div className="flex flex-col gap-5 xs:flex-row">
              <InputProp
                type="text"
                placeholder="Your name"
                Icon={User}
                label="Display Name"
                color="text-softer"
                width="w-full min-w-0"
              />

              <InputProp
                type="text"
                placeholder="user_name"
                Icon={AtSign}
                label="Username"
                color="text-secondary"
                width="w-full min-w-0"
              />
            </div>

            <InputProp
              type="email"
              placeholder="you@example.com"
              Icon={Mail}
              label="Email Address"
              color="text-softer"
              width="sm:w-[28rem] max-[638px]:w-full"
            />

            <PasswordInput 
                label="Password"
                placeholder="Create a strong password..."
                width="sm:w-[28rem] max-[638px]:w-full"
                showStrength={true}
            />

            <PasswordInput 
                label="Confirm Password"
                placeholder="Re-enter your password..."
                width="sm:w-[28rem] max-[638px]:w-full"
                showStrength={false}
            />

            <CheckBoxComp />
        </form>
    )
}