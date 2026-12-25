import type { ReactNode } from "react";

interface PageContainerProps {
    children: ReactNode;
    className?: string;
}

const PageContainer = ({ children, className = "" }: PageContainerProps) => {
    return (
        <div className={`page-container ${className}`.trim()}>{children}</div>
    );
};

export default PageContainer;
