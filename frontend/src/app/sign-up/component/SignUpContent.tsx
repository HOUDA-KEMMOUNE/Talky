import { Heart, User } from "lucide-react"
import  InputProp from "./InputProp"
import  SignUpForm from "./SignUpForm"


function    Header()
{
    return (
        <header
            className="flex flex-col items-center mt-7"
        >
            <h1
                className="text-[1.9rem] font-bold"
            >
                Create Account 
            </h1>

            <div
                className="flex gap-3"
            >
                <p
                    className="text-soft font-sans"
                >
                    Join Talky and start your journey!
                </p>

                <Heart 
                    className="size-6 text-secondary"
                />
            </div>

        </header>
    )
}

export default function SignUpContent()
{
    return (
        <div
            className="max-w-100 mx-auto"
        >
            <Header />
            <SignUpForm />
        </div>
    )
} 