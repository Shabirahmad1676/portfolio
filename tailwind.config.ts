import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                accent: "#c8f23a",
                accent2: "#3afff2",
                surface: "#0c0d10",
                border: "#1a1c22",
                muted: "#4a4d5a",
                "text-dim": "#7a7d8a",
            },
            fontFamily: {
                syne: ["var(--font-syne)", "sans-serif"],
                mono: ["var(--font-dm-mono)", "monospace"],
                serif: ["var(--font-baskerville)", "serif"],
            },
        },
    },
    plugins: [],
};
export default config;
