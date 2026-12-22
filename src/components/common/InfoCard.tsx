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
    blur: "border-white/50 bg-white/50 text-slate-800 backdrop-blur-md",
    white: "border-sky-100 bg-white text-slate-800",
    "white-transparent": "border-white/50 bg-white/70 text-slate-800",
    "black-transparent": "border-white/30 bg-black/50 text-white",
};

const InfoCard = ({ details, background = "white" }: InfoCardProps) => {
    const isDark = background === "black-transparent";

    return (
        <article
            className={`flex w-full gap-3 rounded-xl border p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-col sm:p-5 lg:flex-row lg:items-center ${backgroundStyles[background]}`}
        >
            {details.icon && (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                    <DynamicIcon
                        name={details.icon}
                        size={22}
                        strokeWidth={2}
                    />
                </div>
            )}
            <div className="flex flex-col justify-center gap-1">
                <h2 className="text-sm font-bold">{details.title}</h2>
                {details.description && (
                    <p
                        className={`text-xs leading-5 ${isDark ? "text-slate-200" : "text-slate-600"}`}
                    >
                        {details.description}
                    </p>
                )}
                {details.note && (
                    <p
                        className={`text-xs ${
                            isDark ? "text-slate-400" : "text-slate-500"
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
