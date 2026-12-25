import { Download } from "lucide-react";
import { ASSETS } from "@/constants/assets";

interface ResumeButtonProps {
    variant: "desktop" | "mobile";
    onClick?: () => void;
}

const ResumeButton = ({ variant, onClick }: ResumeButtonProps) => {
    const isDesktop = variant === "desktop";

    return (
        <a
            href={ASSETS.RESUME}
            download
            onClick={onClick}
            className={
                isDesktop
                    ? "hocus:bg-sky-800 bg-surface-soft hidden shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white transition lg:flex"
                    : "bg-surface-soft mt-2 flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white"
            }
        >
            <Download size={isDesktop ? 14 : 16} />
            {isDesktop ? "Resume" : "Download Resume"}
        </a>
    );
};

export default ResumeButton;
