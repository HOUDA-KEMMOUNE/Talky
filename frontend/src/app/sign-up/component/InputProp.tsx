import { type LucideIcon } from 'lucide-react';

type    inputPropType = {
    type: string,
    placeholder: string,
    Icon: LucideIcon,
    label: string,
    color?: string,
    width: string

}

export default function    InputProp({type, placeholder, Icon, label, color, width}: inputPropType)
{
    return (
        <div
        >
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
                    <Icon className={`${color} size-5`}/>
                </div>
                <input 
                    type={type}
                    placeholder={placeholder}
                    className="text-input-text
                               focus:outline-none focus-visible:outline-none ring-0 focus:ring-0
                               font-sans font-medium" 
                />
            </div>

        </div>
    );
}
