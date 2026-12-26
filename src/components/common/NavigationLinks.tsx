import Link from "next/link";
import type { MouseEvent } from "react";

import { navigation } from "@/constants/navigation";

interface NavigationLinksProps {
    activeSection: string;
    variant: "desktop" | "mobile";
    onNavigate: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
}

const NavigationLinks = ({
    activeSection,
    variant,
    onNavigate,
}: NavigationLinksProps) => {
    const isDesktop = variant === "desktop";

    return navigation.map((item) => {
        const isActive = activeSection === item.id;

        const className = isDesktop
            ? `rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors ${
                  isActive
                      ? "bg-primary-soft font-bold text-sky-600"
                      : "hocus:bg-surface-soft hocus:text-white hocus:font-bold text-text-secondary font-medium"
              }`
            : `rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                      ? "bg-surface-soft text-sky-600"
                      : "hocus:bg-surface-soft hocus:text-sky-600 text-slate-700"
              }`;

        return (
            <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => onNavigate(event, item.id)}
                className={className}
            >
                {item.label}
            </Link>
        );
    });
};

export default NavigationLinks;
