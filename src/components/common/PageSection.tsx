import type { ReactNode } from "react";

interface PageSectionProps {
    id: string;
    children: ReactNode;
    className?: string;
}

const PageSection = ({ id, children, className = "" }: PageSectionProps) => {
    return (
        <section
            data-section
            id={id}
            className={`relative isolate min-h-[calc(100dvh-var(--header-height))] ${className}`}
        >
            {children}
        </section>
    );
};

export default PageSection;
