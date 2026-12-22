"use client";

import { useSyncExternalStore } from "react";

const mediaQuery = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
    const media = window.matchMedia(mediaQuery);

    media.addEventListener("change", callback);

    return () => media.removeEventListener("change", callback);
}

export default function useReducedMotion() {
    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(mediaQuery).matches,
        () => true,
    );
}
