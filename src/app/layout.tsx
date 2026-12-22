import SmoothScroll from "@/components/common/Smoothscroll";
import Navbar from "@/components/layouts/Navbar";
import type { Metadata } from "next";
import "./globals.css";

import localFont from "next/font/local";

export const founders = localFont({
    src: [
        { path: "../../public/fonts/Light.otf", weight: "300" },
        { path: "../../public/fonts/Regular.woff2", weight: "400" },
        { path: "../../public/fonts/Medium.woff2", weight: "500" },
        { path: "../../public/fonts/Semibold.otf", weight: "600" },
        { path: "../../public/fonts/Bold.woff2", weight: "700" },
    ],
    variable: "--font-founders",
    display: "swap",
});
export const metadata: Metadata = {
    metadataBase: new URL("https://....."),

    title: {
        default: "More Nutrition | Better Nutrition for Everyday Wellness",
        template: "%s | More Nutrition",
    },

    description:
        "Discover More Nutrition, explore nutritional products, and find everyday essentials to support a balanced and healthy lifestyle.",

    keywords: [
        "More Nutrition",
        "Nutrition",
        "Healthy Lifestyle",
        "Wellness",
        "Nutritional Products",
        "Health and Nutrition",
        "Balanced Nutrition",
    ],

    applicationName: "More Nutrition",

    authors: [{ name: "More Nutrition" }],
    creator: "More Nutrition",
    publisher: "More Nutrition",

    alternates: {
        canonical: "/",
    },

    openGraph: {
        type: "website",
        locale: "en_US",
        url: "/",
        siteName: "More Nutrition",
        title: "More Nutrition | Better Nutrition for Everyday Wellness",
        description:
            "Explore More Nutrition and discover nutritional products for your everyday wellness journey.",
        images: [
            {
                url: "/images/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "More Nutrition",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "More Nutrition | Better Nutrition for Everyday Wellness",
        description:
            "Discover nutritional products for a balanced and healthy lifestyle.",
        images: ["/images/og-image.jpg"],
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },

    icons: {
        icon: "/favicon.ico",
        apple: "/apple-touch-icon.png",
    },

    category: "Health and Wellness",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={`{founders.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col">
                <SmoothScroll>
                    <Navbar />
                    {children}
                </SmoothScroll>
            </body>
        </html>
    );
}
