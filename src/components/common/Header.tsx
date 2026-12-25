"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";

import NavigationLinks from "@/components/common/NavigationLinks";
import ResumeButton from "@/components/common/ResumeButton";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { ANCHORS } from "@/constants/routes";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    const { activeSection, scrollToSection } = useSectionNavigation();

    useEffect(() => {
        const mediaQuery = window.matchMedia("(min-width: 1024px)");

        const handleBreakpointChange = () => {
            if (mediaQuery.matches) {
                setMenuOpen(false);
            }
        };

        mediaQuery.addEventListener("change", handleBreakpointChange);

        return () => {
            mediaQuery.removeEventListener("change", handleBreakpointChange);
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [menuOpen]);

    const handleNavigation = (
        event: MouseEvent<HTMLAnchorElement>,
        id: string,
    ) => {
        event.preventDefault();
        scrollToSection(id);
        setMenuOpen(false);
    };

    return (
        <header className="border-border bg-surface/95 sticky top-0 z-50 w-full border-b backdrop-blur-md">
            <div className="flex h-[var(--header-height)] w-full items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link
                    href={ANCHORS.HERO}
                    className="flex shrink-0 items-center gap-2"
                    onClick={(event) => handleNavigation(event, "hero")}
                >
                    <span className="bg-primary-soft flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-sky-600">
                        S
                    </span>

                    <span className="text-text-primary text-sm font-bold whitespace-nowrap sm:text-base">
                        Suhas S Rao
                    </span>
                </Link>

                {/* DESKTOP NAVIGATION */}
                <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
                    <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
                        <NavigationLinks
                            variant="desktop"
                            activeSection={activeSection}
                            onNavigate={handleNavigation}
                        />
                    </nav>
                </nav>

                <ResumeButton variant="desktop" />

                {/* MOBILE MENU BUTTON */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="hocus:bg-surface-soft flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 lg:hidden"
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* MOBILE NAVIGATION */}
            {menuOpen && (
                <nav className="border-border bg-surface max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-t px-5 py-4 shadow-lg lg:hidden">
                    <div className="flex flex-col gap-1">
                        <NavigationLinks
                            variant="mobile"
                            activeSection={activeSection}
                            onNavigate={handleNavigation}
                        />

                        <ResumeButton variant="desktop" />
                    </div>
                </nav>
            )}
        </header>
    );
};

export default Header;
