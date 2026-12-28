"use client"
import { useState } from "react"
import { LockKeyhole, Eye, EyeClosed } from "lucide-react";

// <LockKeyhole /> <Eye /> <EyeClosed />

type    passInputType = {
    label: string,
    placeholder: string,
    width: string,
    showStrength?: boolean
}

export default function PasswordInput({label, placeholder, width, showStrength=false}: passInputType)
{
    const   [seePass, setSeePass] = useState(false);
    
    return (
        <div>
            <label
                className="font-sans font-medium"
            >
                {label}
            </label>

            <div
                className={`flex gap-3 border ${width} 
                bg-background-border border-text-border
                h-10 pl-2 rounded-lg mt-2`}
            >
                <div
                    className="flex justify-center items-center"
                >
                    <LockKeyhole className="size-5 text-softer"/>
                </div>
                <input 
                    type={seePass ? "text" : "password"}
                    placeholder={placeholder}
                    className="text-input-text
                               focus:outline-none focus-visible:outline-none ring-0 focus:ring-0
                               font-sans w-full font-medium"
                />

                <button
                    type="button"
                    onClick={() => setSeePass((prev) => !prev)}
                    className="pr-3"
                >
                    {seePass ? (
                        <Eye className="size-5 text-secondary"/>
                    ) : (
                        <EyeClosed className="size-5 text-secondary"/>
                    )
                }
                </button>


            </div>
            {showStrength && (
                <div className="flex gap-2">
                    {
                        [1, 2, 3, 4].map((bar) => (
                            <div
                                key={bar}
                                className="mt-3 h-1.5 w-full rounded-full bg-gray-200 flex-1"
                            />                                        
                        ))
                    }
                </div>
            )}
    
        </div>
    );
}