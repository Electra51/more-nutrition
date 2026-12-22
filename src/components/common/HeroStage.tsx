"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const ProductCan = dynamic(() => import("./ProductCan"), { ssr: false });

const facts = [
    {
        value: "20",
        unit: "G",
        text: "of Protein",
        position: "left-[18%] top-[18%]",
    },
    {
        value: "95",
        unit: "%",
        text: "less Sugar",
        position: "left-[4%] top-[39%]",
    },
    {
        value: "85",
        unit: "MG",
        text: "of Caffeine",
        position: "left-0 top-[64%]",
    },
];

export default function HeroStage() {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            gsap.matchMedia().add(
                "(prefers-reduced-motion: no-preference)",
                () => {
                    gsap.utils
                        .toArray<HTMLElement>("[data-fact]")
                        .forEach((el, i) => {
                            gsap.to(el, {
                                y: -8,
                                duration: 1.4 + i * 0.25,
                                ease: "sine.inOut",
                                yoyo: true,
                                repeat: -1,
                            });
                        });
                },
            );
        },
        { scope: root },
    );

    return (
        <div
            ref={root}
            className="relative mx-auto aspect-square w-full max-w-160"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="absolute inset-0 size-full"
            >
                <circle
                    cx="50"
                    cy="55"
                    r="40"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.8"
                />
            </svg>

            <div className="absolute inset-x-[15%] inset-y-0">
                <ProductCan />
            </div>

            <ul>
                {facts.map((fact) => (
                    <li
                        key={fact.text}
                        data-fact
                        className={`absolute w-[18%] ${fact.position}`}
                    >
                        <div className="flex aspect-square flex-col items-center justify-center rounded-full bg-[#E6EEDF] text-primary transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-8 hover:scale-105">
                            <span className="text-xl font-bold leading-none sm:text-3xl">
                                {fact.value}
                                <span className="text-[0.6em]">
                                    {fact.unit}
                                </span>
                            </span>
                            <span className="text-[10px] sm:text-sm">
                                {fact.text}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
