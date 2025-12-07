import localFont from "next/font/local";

export const neuePlak = localFont({
    src: [
        { path: "../public/assets/neue-plak/Neue Plak Light.ttf", weight: "300", style: "normal" },
        { path: "../public/assets/neue-plak/Neue Plak Regular.ttf", weight: "400", style: "normal" },
        { path: "../public/assets/neue-plak/Neue Plak SemiBold.ttf", weight: "600", style: "normal" },
        { path: "../public/assets/neue-plak/Neue Plak Bold.ttf", weight: "700", style: "normal" },
        // include text fonts as well

    ],
    variable: "--font-display",
    display: "swap",
})