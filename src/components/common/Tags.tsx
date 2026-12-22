import type { ReactNode } from "react";

type TagSize = "sm" | "md" | "lg";
type TagVariant = "solid" | "soft" | "outline" | "glass";

interface TagProps {
    children: ReactNode;
    bg?: string;
    color?: string;
    border?: string;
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
    solid: "border-transparent",
    soft: "border-transparent",
    outline: "bg-transparent",
    glass: "backdrop-blur-md",
};

const Tag = ({
    children,
    bg = "bg-sky-200",
    color = "text-sky-800",
    border = "border border-sky-100",
    size = "md",
    variant = "soft",
    rounded = "rounded-full",
    className = "",
}: TagProps) => {
    return (
        <span
            className={`inline-flex items-center justify-center font-medium whitespace-nowrap ${bg} ${color} ${border} ${sizeClasses[size]} ${variantClasses[variant]} ${rounded} ${className}`}
        >
            {children}
        </span>
    );
};

export default Tag;
