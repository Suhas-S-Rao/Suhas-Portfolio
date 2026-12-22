import Link from "next/link";

interface SectionHeaderProps {
    title: string;
    btnText?: string;
    link?: string;
}

const SectionHeader = ({ title, btnText, link }: SectionHeaderProps) => {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white px-5 py-3 shadow shadow-xl">
            <div className="flex items-center gap-3">
                <span className="h-5 w-1 rounded-full bg-sky-400" />
                <h2 className="text-lg font-bold text-slate-800">{title}</h2>
            </div>
            {btnText && link && (
                <Link
                    href={link}
                    className="text-sm font-semibold text-sky-600 hover:text-sky-800"
                >
                    {btnText}
                </Link>
            )}
        </div>
    );
};

export default SectionHeader;
