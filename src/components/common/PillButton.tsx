import ArrowUpRightIcon from "@/components/icons/ArrowUpRightIcon";
import Link from "next/link";

type Props = { href: string; label: string; tone?: "light" | "dark" };

const ease =
    "transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none";

export default function PillButton({ href, label, tone = "light" }: Props) {
    const color =
        tone === "dark" ? "bg-primary text-white" : "bg-[#E6EEDF] text-primary";
    const circle = `${color} ${ease} flex size-8 shrink-0 items-center justify-center rounded-full md:size-10 lg:size-12`;

    return (
        <Link
            href={href}
            className="group relative inline-flex items-center rounded-full font-semibold"
        >
            <span
                className={`${circle} group-hover:scale-0 group-focus-visible:scale-0`}
            >
                <ArrowUpRightIcon className="size-4 lg:size-5" />
            </span>
            <span
                className={`${color} ${ease} flex h-8 items-center whitespace-nowrap rounded-full px-4 text-sm group-hover:-translate-x-8 group-hover:-rotate-5 group-focus-visible:-translate-x-8 group-focus-visible:-rotate-5 md:h-10 md:text-lg md:group-hover:-translate-x-10 md:group-focus-visible:-translate-x-10 lg:h-12 lg:px-6 lg:text-2xl lg:group-hover:-translate-x-12 lg:group-focus-visible:-translate-x-12`}
            >
                {label}
            </span>
            <span
                aria-hidden="true"
                className={`${circle} absolute right-0 scale-0 group-hover:scale-100 group-focus-visible:scale-100`}
            >
                <ArrowUpRightIcon className="size-4 lg:size-5" />
            </span>
        </Link>
    );
}
