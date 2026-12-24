import type { CSSProperties } from "react";
import DynamicIcon from "./DynamicIcon";

type QuoteBackground =
    | "gradient"
    | "white"
    | "transparent"
    | "glass"
    | "white-transparent"
    | "black-transparent";

interface QuoteProps {
    text?: string;
    background?: QuoteBackground;
    top?: number | string;
    right?: number | string;
    bottom?: number | string;
    left?: number | string;
    position?: "relative" | "absolute";
}

const backgrounds: Record<QuoteBackground, string> = {
    gradient: "border-sky-100 bg-gradient-to-br from-sky-50 to-white",
    white: "border-sky-100 bg-white",
    transparent: "border-transparent bg-transparent",
    glass: "border-white/30 bg-white/30 backdrop-blur-md",
    "white-transparent": "border-white/50 bg-white/90",
    "black-transparent": "border-white/30 bg-black/50",
};

const toCssUnit = (value?: number | string) =>
    value === undefined
        ? undefined
        : typeof value === "number"
          ? `${value}px`
          : value;
const Quote = ({
    text,
    background = "gradient",
    top,
    right,
    bottom,
    left,
    position = "absolute",
}: QuoteProps) => {
    const isDark = background === "black-transparent";

    if (!text) {
        return null;
    }

    return (
        <div
            className={`px-5 pb-8 ${position} lg:[top:var(--quote-top)] lg:[right:var(--quote-right)] lg:[bottom:var(--quote-bottom)] lg:[left:var(--quote-left)] lg:pr-8`}
            style={
                {
                    "--quote-top": toCssUnit(top),
                    "--quote-right": toCssUnit(right),
                    "--quote-bottom": toCssUnit(bottom),
                    "--quote-left": toCssUnit(left),
                } as CSSProperties
            }
        >
            <aside
                className={`mx-auto w-full max-w-sm rounded-3xl border p-6 shadow-sm ${backgrounds[background]}`}
            >
                <DynamicIcon
                    name="quote"
                    size={28}
                    className={isDark ? "text-sky-300" : "text-sky-600"}
                />

                <p
                    className={`mt-4 text-sm leading-7 font-medium italic ${isDark ? "text-slate-100" : "text-slate-600"}`}
                >
                    {text}
                </p>
            </aside>
        </div>
    );
};

export default Quote;
