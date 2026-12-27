import  InputProp from "./InputProp"
import { User, AtSign, Mail } from "lucide-react"

// <AtSign /> <Mail />
export default function SignUpForm()
{
    return (
        <form
            className="mx-auto mt-10 flex w-full max-w-125 flex-col gap-6 px-4"
        >
            <div
                className="flex gap-5"
            >
                <InputProp
                    type="text"
                    placeholder="Your name"
                    Icon={User}
                    label="Display Name"
                    color="text-softer"
                    width="w-56"
                />

                <InputProp
                    type="text"
                    placeholder="user_name"
                    Icon={AtSign}
                    label="Username"
                    color="text-secondary"
                    width="w-56"
                />

            </div>

            <InputProp
                type="email"
                placeholder="you@example.com"
                Icon={Mail}
                label="Email Address"
                color="text-softer"
                width="w-full"
            />
        </form>
    )
}