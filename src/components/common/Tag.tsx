import type { ReactNode } from "react";

type TagSize = "sm" | "md" | "lg";
type TagVariant = "solid" | "soft" | "outline" | "glass";

interface TagProps {
    children: ReactNode;
    size?: TagSize;
    variant?: TagVariant;
    rounded?: string;
    className?: string;
}

const sizeClasses: Record<TagSize, string> = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-3 text-sm",
    lg: "px-5 py-4 text-base",
};

const variantClasses: Record<TagVariant, string> = {
    solid: "border border-transparent bg-sky-600 text-white",
    soft: "border border-transparent bg-primary-soft text-sky-800",
    outline: "border border-sky-600 bg-transparent text-primary-dark",
    glass: "border border-white/50 bg-surface/50 text-sky-800 backdrop-blur-md",
};

const Tag = ({
    children,
    size = "md",
    variant = "soft",
    rounded = "rounded-full",
    className = "",
}: TagProps) => {
    return (
        <span
            className={`inline-flex max-w-full items-center justify-center font-medium break-words whitespace-normal ${sizeClasses[size]} ${variantClasses[variant]} ${rounded} ${className}`}
        >
            {children}
        </span>
    );
};

export default Tag;
