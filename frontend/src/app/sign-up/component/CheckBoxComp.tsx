
"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

export default function CheckBoxComp() {

    const [isChecked, setIsChecked] = useState(false);

    return (
        <div className="flex items-center gap-2">

            <button
                type="button"
                onClick={() => setIsChecked((prev) => !prev)}
                className={`size-4 rounded border flex items-center justify-center
                    transition-colors duration-200
                    ${isChecked
                        ? "bg-secondary border-secondary"
                        : "bg-background-border border-text-border"
                    }`}
                aria-pressed={isChecked}
                aria-label="Agree to Terms and Privacy Policy"
            >
                {isChecked && (
                    <Check className="size-3 text-white" strokeWidth={3} />
                )}
            </button>

            <p className="font-sans text-sm text-soft">
                I agree to Talky's{" "}

                <Link
                    href="/terms"
                    className="text-secondary hover:underline font-medium"
                >
                    Terms
                </Link>

                {" "}&{" "}

                <Link
                    href="/privacy"
                    className="text-secondary hover:underline font-medium"
                >
                    Privacy Policy
                </Link>
            </p>

        </div>
    );
}
