import type { IconKey } from "@/constants/icons";
import DynamicIcon from "./DynamicIcon";

type InfoCardBackground =
    "blur" | "white" | "white-transparent" | "black-transparent";

interface InfoCardProps {
    details: {
        title: string;
        icon?: IconKey;
        description?: string;
        note?: string;
    };
    background?: InfoCardBackground;
}

const backgroundStyles: Record<InfoCardBackground, string> = {
    blur: "border-white/50 bg-surface/50 text-text-primary backdrop-blur-md",
    white: "border-border bg-surface text-text-primary",
    "white-transparent": "border-white/50 bg-surface/70 text-text-primary",
    "black-transparent": "border-white/30 bg-black/50 text-white",
};

const InfoCard = ({ details, background = "white" }: InfoCardProps) => {
    const isDark = background === "black-transparent";

    return (
        <article
            className={`flex w-full items-center gap-3 rounded-xl border p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5 ${backgroundStyles[background]}`}
        >
            {details.icon && (
                <div className="bg-primary-soft flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-sky-700">
                    <DynamicIcon
                        name={details.icon}
                        size={22}
                        strokeWidth={2}
                    />
                </div>
            )}
            <div className="flex flex-col justify-center gap-1">
                <h3 className="text-sm font-bold">{details.title}</h3>
                {details.description && (
                    <p
                        className={`text-sm leading-5 ${isDark ? "text-slate-300" : "text-text-secondary"}`}
                    >
                        {details.description}
                    </p>
                )}
                {details.note && (
                    <p
                        className={`text-sm ${
                            isDark ? "text-slate-400" : "text-text-muted"
                        }`}
                    >
                        {details.note}
                    </p>
                )}
            </div>
        </article>
    );
};

export default InfoCard;
