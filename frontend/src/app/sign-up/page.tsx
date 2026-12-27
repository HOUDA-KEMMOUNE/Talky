import type { Metadata } from "next";
import SignUpContent from "./component/SignUpContent";

export const metadata: Metadata = {
    title: "Talky | Sign up",
    description: "Create your free Talky account to start chatting, sharing, and staying connected with friends and communities in real time."
}

export default function SignUp()
{
    return (
        <SignUpContent />
    )
}