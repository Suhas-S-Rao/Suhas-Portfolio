import Link from "next/link";

interface SectionHeaderProps {
    title: string;
    btnText?: string;
    link?: string;
}

const SectionHeader = ({ title, btnText, link }: SectionHeaderProps) => {
    return (
        <div className="shadow-soft bg-surface flex flex-wrap items-center justify-between gap-4 rounded-xl px-5 py-3">
            <div className="flex items-center gap-3">
                <span className="h-5 w-1 rounded-full bg-sky-400" />
                <h2 className="text-text-primary text-lg font-bold">{title}</h2>
            </div>
            {btnText && link && (
                <Link
                    href={link}
                    className="hocus:text-sky-800 text-sm font-semibold text-sky-600"
                >
                    {btnText}
                </Link>
            )}
        </div>
    );
};

export default SectionHeader;
