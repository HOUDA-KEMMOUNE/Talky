import { Heart } from "lucide-react"

function    Header()
{
    return (
        <header>
            <h1>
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