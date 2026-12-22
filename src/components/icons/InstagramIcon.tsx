import type { SVGProps } from "react";

export default function InstagramIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            width={24}
            height={24}
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path d="M23,31H9c-4.4,0-8-3.6-8-8V9c0-4.4,3.6-8,8-8h14c4.4,0,8,3.6,8,8v14C31,27.4,27.4,31,23,31z" />
            <circle cx={16} cy={16} r={7} />
            <circle cx={24} cy={7} r={1} />
        </svg>
    );
}
