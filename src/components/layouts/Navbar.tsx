"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { useEffect, useState } from "react";

import PillButton from "@/components/common/PillButton";
import ArrowUpRightIcon from "@/components/icons/ArrowUpRightIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import TikTokIcon from "@/components/icons/TikTokIcon";
import YouTubeIcon from "@/components/icons/YouTubeIcon";

const socialLinks = [
    {
        name: "Instagram",
        href: "https://www.instagram.com/",
        icon: InstagramIcon,
    },
    { name: "TikTok", href: "https://www.tiktok.com/", icon: TikTokIcon },
    { name: "YouTube", href: "https://www.youtube.com/", icon: YouTubeIcon },
];

const navLinks = [
    {
        label: "Nutrition",
        href: "#nutrition",
        tilt: "group-hover:-rotate-5 group-focus-visible:-rotate-5",
    },
    {
        label: "Benefits",
        href: "#benefits",
        tilt: "group-hover:-rotate-3 group-focus-visible:-rotate-3",
    },
    {
        label: "Reviews",
        href: "#reviews",
        tilt: "group-hover:rotate-5 group-focus-visible:rotate-5",
    },
];

// The link stays still and only its inner span moves, so hover does not flicker at the edges
const wobble =
    "transition-[translate,rotate,background-color,color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1 group-hover:-rotate-8 group-focus-visible:-translate-y-1 group-focus-visible:-rotate-8 motion-reduce:transition-none";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const lenis = useLenis();

    // Lock scrolling while the menu is open (only one effect should do this)
    useEffect(() => {
        if (!isMenuOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        lenis?.stop();

        return () => {
            document.body.style.overflow = previousOverflow;
            lenis?.start();
        };
    }, [isMenuOpen, lenis]);

    // Close menu on Escape or desktop resize
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsMenuOpen(false);
        };
        const handleResize = () => {
            if (window.innerWidth >= 1024) setIsMenuOpen(false);
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    // Lenis ignores anchor clicks while stopped, so scroll after the menu has closed
    const goTo = (href: string) => {
        setIsMenuOpen(false);
        requestAnimationFrame(() => lenis?.scrollTo(href));
    };

    return (
        <header className="w-full bg-[#F1ABA9]">
            <nav
                aria-label="Main navigation"
                className="flex items-center justify-between gap-2 px-3 py-4 md:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-9 lg:py-8"
            >
                {/* Social links */}
                <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                    {socialLinks.map(({ name, href, icon: Icon }) => (
                        <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={name}
                            className="group rounded-full"
                        >
                            <span
                                className={`${wobble} flex size-8 items-center justify-center rounded-full bg-[#E6EEDF] text-primary group-hover:bg-secondary group-hover:text-white md:size-10 lg:size-12`}
                            >
                                <Icon className="size-4 lg:size-6" />
                            </span>
                        </a>
                    ))}
                </div>

                {/* Desktop navigation links */}
                <ul className="hidden items-center justify-center gap-3 lg:flex">
                    {navLinks.map(({ label, href, tilt }) => (
                        <li key={label}>
                            <Link
                                href={href}
                                className="group block rounded-full"
                            >
                                <span
                                    className={`block rounded-full bg-[#335C30]/15 px-4 py-2 text-xl font-semibold text-white transition-[translate,rotate] duration-300 ease-[cubic-bezier(0.34,1.8,0.64,1)] group-hover:-translate-y-3 group-focus-visible:-translate-y-3 motion-reduce:transition-none xl:text-2xl ${tilt}`}
                                >
                                    {label}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Shop and menu buttons */}
                <div className="flex shrink-0 items-center gap-1.5 justify-self-end md:gap-2">
                    <PillButton href="/shop" label="Shop all" />

                    <button
                        type="button"
                        aria-label="Open menu"
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setIsMenuOpen(true)}
                        className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#E6EEDF] text-primary transition-colors duration-300 hover:bg-[#335C30] hover:text-white md:size-10 lg:hidden"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            className="size-5 md:size-6"
                        >
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Backdrop */}
            <div
                aria-hidden="true"
                onClick={() => setIsMenuOpen(false)}
                className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-[opacity,visibility] duration-300 lg:hidden ${
                    isMenuOpen ? "visible opacity-100" : "invisible opacity-0"
                }`}
            />

            {/* Mobile and tablet offcanvas menu */}
            <aside
                id="mobile-menu"
                aria-label="Mobile navigation"
                inert={!isMenuOpen}
                data-lenis-prevent
                className={`fixed inset-y-0 left-0 z-50 flex w-[85%] max-w-95 flex-col overflow-y-auto bg-[#E6EEDF] p-6 text-primary shadow-xl transition-transform duration-300 ease-in-out motion-reduce:transition-none md:p-8 lg:hidden ${
                    isMenuOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="mb-10 flex items-center justify-between">
                    <h2 className="text-3xl font-semibold">Menu</h2>

                    <button
                        type="button"
                        aria-label="Close menu"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-secondary text-white"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            className="size-6"
                        >
                            <path d="m6 6 12 12M18 6 6 18" />
                        </svg>
                    </button>
                </div>

                <ul className="flex flex-col gap-2">
                    {navLinks.map(({ label, href }) => (
                        <li key={label}>
                            <Link
                                href={href}
                                onClick={() => goTo(href)}
                                className="group flex items-center justify-between border-b border-secondary/20 py-4 text-2xl font-medium transition-colors duration-300 hover:text-secondary/60"
                            >
                                {label}
                                <ArrowUpRightIcon className="size-6 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </aside>
        </header>
    );
}
