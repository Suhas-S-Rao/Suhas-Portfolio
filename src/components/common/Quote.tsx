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
}

const backgrounds: Record<QuoteBackground, string> = {
    gradient: "border-border bg-gradient-to-br from-sky-50 to-white",
    white: "border-border bg-surface",
    transparent: "border-transparent bg-transparent",
    glass: "border-white/30 bg-surface/30 backdrop-blur-md",
    "white-transparent": "border-white/50 bg-surface/90",
    "black-transparent": "border-white/30 bg-black/50",
};

const Quote = ({ text, background = "gradient" }: QuoteProps) => {
    const isDark = background === "black-transparent";

    if (!text) {
        return null;
    }

    return (
        <div className="relative px-5 pb-8 lg:pr-8">
            <aside
                className={`mx-auto w-full max-w-sm rounded-3xl border p-6 shadow-sm ${backgrounds[background]}`}
            >
                <DynamicIcon
                    name="quote"
                    size={28}
                    className={isDark ? "text-sky-300" : "text-sky-600"}
                />
                <p
                    className={`mt-4 text-sm leading-7 font-medium italic ${isDark ? "text-slate-100" : "text-text-secondary"}`}
                >
                    {text}
                </p>
            </aside>
        </div>
    );
};

export default Quote;
