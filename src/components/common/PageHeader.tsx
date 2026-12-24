import type { IconKey } from "@/constants/icons";
import Link from "next/link";
import DynamicIcon from "./DynamicIcon";

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    description?: string;
    button?: {
        label: string;
        href: string;
        icon?: IconKey;
        download?: boolean;
    };
}

const PageHeader = ({
    title,
    subtitle,
    description,
    button,
}: PageHeaderProps) => {
    const buttonClasses =
        "inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-sky-200 transition hover:bg-sky-600";

    const buttonContent = button && (
        <>
            {button.icon && <DynamicIcon name={button.icon} size={16} />}
            {button.label}
        </>
    );

    return (
        <div className="max-w-2xl space-y-5">
            <h1 className="text-2xl font-bold tracking-tight text-slate-800 md:text-3xl">
                {title}
            </h1>
            {subtitle && (
                <p className="text-xs font-medium text-sky-700 md:text-sm">
                    {subtitle}
                </p>
            )}
            {description && (
                <p className="text-sm leading-7 text-slate-900 md:text-base">
                    {description}
                </p>
            )}
            {button &&
                (button.download ? (
                    <a href={button.href} download className={buttonClasses}>
                        {buttonContent}
                    </a>
                ) : (
                    <Link href={button.href} className={buttonClasses}>
                        {buttonContent}
                    </Link>
                ))}
        </div>
    );
};

export default PageHeader;
