"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CURVE = "M -100 270 Q 720 -10 1540 270";
const PHRASE = "IT’S A MATCH(A) • ";

export default function CurvedMarquee() {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            gsap.matchMedia().add(
                "(prefers-reduced-motion: no-preference)",
                () => {
                    gsap.fromTo(
                        "textPath",
                        { attr: { startOffset: "-40%" } },
                        {
                            attr: { startOffset: "0%" },
                            ease: "none",
                            scrollTrigger: {
                                trigger: root.current,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: true,
                            },
                        },
                    );
                },
            );
        },
        { scope: root },
    );

    return (
        <div ref={root} className="overflow-hidden">
            <p className="sr-only">It’s a match(a)</p>
            {/* Wider than the screen on phones so the lettering stays readable */}
            <svg
                aria-hidden="true"
                viewBox="0 0 1440 320"
                className="-ml-[50%] block w-[200%] md:ml-0 md:w-full"
            >
                <path d={`${CURVE} V 320 H -100 Z`} fill="#E6EEDF" />
                <path
                    id="match-curve"
                    d={CURVE}
                    fill="none"
                    stroke="#234B1F"
                    strokeWidth="120"
                />
                <text
                    fill="#C5DDB3"
                    fontSize="76"
                    fontWeight="800"
                    dominantBaseline="central"
                >
                    <textPath href="#match-curve" startOffset="-20%">
                        {PHRASE.repeat(8)}
                    </textPath>
                </text>
            </svg>
        </div>
    );
}
