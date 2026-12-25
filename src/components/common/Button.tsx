import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary";
}

const Button = ({
    variant = "primary",
    className = "",
    type = "button",
    children,
    ...props
}: ButtonProps) => {
    const baseClassName =
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";

    const variantClassName = {
        primary:
            "hocus:bg-sky-800 bg-surface-soft text-white shadow-md shadow-sky-200",
        secondary:
            "hocus:border-sky-400 hocus:text-sky-600 bg-surface border border-sky-200 text-slate-700",
    };

    return (
        <button
            type={type}
            className={`${baseClassName} ${variantClassName[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
