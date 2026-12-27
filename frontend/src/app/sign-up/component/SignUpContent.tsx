import { Heart } from "lucide-react"

function    Header()
{
    return (
        <header>
            <h1
                className="text-[1.8rem] font-bold"
            >
                Create Account 
            </h1>
            <p>
                Join Talky and start your journey!
                <span>
                    <Heart /> 
                </span>
            </p>
        </header>
    )
}

export default function SignUpContent()
{
    return (
        <div>
            <Header />
        </div>
    )
} 