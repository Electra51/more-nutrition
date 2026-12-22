"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";
import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: ReactNode }) {
    const ref = useRef<LenisRef>(null);

    const [reduce, setReduce] = useState(false);

    useEffect(() => {
        setReduce(
            window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        );
        // Drive Lenis from GSAP's ticker so scroll and animation share one frame loop
        const raf = (time: number) => ref.current?.lenis?.raf(time * 1000);
        gsap.ticker.add(raf);
        return () => {
            gsap.ticker.remove(raf);
        };
    }, []);

    return (
        <ReactLenis
            root
            ref={ref}
            options={{ autoRaf: false, anchors: true, smoothWheel: !reduce }}
        >
            {children}
        </ReactLenis>
    );
}
