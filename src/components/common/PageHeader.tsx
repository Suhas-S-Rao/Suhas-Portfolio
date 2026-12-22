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
            <h1 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
                {title}
            </h1>
            {subtitle && (
                <p className="text-base font-medium text-sky-700 sm:text-lg">
                    {subtitle}
                </p>
            )}
            {description && (
                <p className="text-sm leading-7 text-slate-900 sm:text-base">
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
