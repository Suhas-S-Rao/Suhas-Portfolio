"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";

const navigation = [
    { label: "Home", href: "#hero", id: "hero" },
    { label: "About", href: "#about", id: "about" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Leadership", href: "#leadership", id: "leadership" },
    { label: "Product", href: "#product", id: "product" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Contact", href: "#contact", id: "contact" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");
    const pathname = usePathname();

    const scrollToSection = useCallback((id: string) => {
        const section = document.getElementById(id);
        const main = document.querySelector("main");

        if (!section || !main) return;

        const mainRect = main.getBoundingClientRect();
        const sectionRect = section.getBoundingClientRect();

        const top = main.scrollTop + sectionRect.top - mainRect.top;

        main.scrollTo({
            top,
            behavior: "smooth",
        });

        window.history.replaceState(null, "", `#${id}`);
        setActiveSection(id);
        setMenuOpen(false);
    }, []);

    // Observe sections while scrolling
    useEffect(() => {
        const main = document.querySelector("main");

        if (!main) return;

        const sections = navigation
            .map((item) => document.getElementById(item.id))
            .filter((section): section is HTMLElement => !!section);

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (!visibleSections.length) return;

                const id = visibleSections[0].target.id;

                setActiveSection(id);
                window.history.replaceState(null, "", `#${id}`);
            },
            {
                root: main,
                rootMargin: "-15% 0px -65% 0px",
                threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
            },
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, [pathname]);

    // Handle initial URL hash
    useEffect(() => {
        const hash = window.location.hash.slice(1);

        if (hash && navigation.some((item) => item.id === hash)) {
            requestAnimationFrame(() => scrollToSection(hash));
        }
    }, [scrollToSection]);

    const handleNavigation = (
        event: React.MouseEvent<HTMLAnchorElement>,
        id: string,
    ) => {
        event.preventDefault();
        scrollToSection(id);
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-sky-100 bg-white/95 backdrop-blur-md">
            <div className="flex h-[68px] w-full items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-2"
                    onClick={(event) => handleNavigation(event, "hero")}
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sm font-bold text-sky-600">
                        S
                    </span>

                    <span className="text-sm font-bold whitespace-nowrap text-slate-800 sm:text-base">
                        Suhas S Rao
                    </span>
                </Link>

                {/* DESKTOP NAVIGATION */}
                <nav
                    aria-label="Primary"
                    className="hidden items-center gap-5 lg:flex xl:gap-8"
                >
                    {navigation.map((item) => {
                        const isActive = activeSection === item.id;

                        return (
                            <a
                                key={item.id}
                                href={item.href}
                                onClick={(event) =>
                                    handleNavigation(event, item.id)
                                }
                                aria-current={isActive ? "location" : undefined}
                                className={`rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors ${
                                    isActive
                                        ? "bg-sky-100 font-bold text-sky-600"
                                        : "font-medium text-slate-600 hover:bg-sky-50 hover:text-sky-600"
                                }`}
                            >
                                {item.label}
                            </a>
                        );
                    })}
                </nav>

                {/* RESUME */}
                <a
                    href="/resume.pdf"
                    download
                    className="hidden shrink-0 items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-600 lg:flex"
                >
                    <Download size={14} />
                    Resume
                </a>

                {/* MOBILE MENU BUTTON */}
                <button
                    type="button"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-sky-50 lg:hidden"
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* MOBILE NAVIGATION */}
            {menuOpen && (
                <nav
                    aria-label="Mobile"
                    className="border-t border-sky-100 bg-white px-5 py-4 shadow-lg lg:hidden"
                >
                    <div className="flex flex-col gap-1">
                        {navigation.map((item) => {
                            const isActive = activeSection === item.id;

                            return (
                                <a
                                    key={item.id}
                                    href={item.href}
                                    aria-current={
                                        isActive ? "location" : undefined
                                    }
                                    onClick={(event) =>
                                        handleNavigation(event, item.id)
                                    }
                                    className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                                        isActive
                                            ? "bg-sky-50 text-sky-600"
                                            : "text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                                    }`}
                                >
                                    {item.label}
                                </a>
                            );
                        })}

                        <a
                            href="/resume.pdf"
                            download
                            onClick={() => setMenuOpen(false)}
                            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-sky-500 px-4 py-3 text-sm font-semibold text-white"
                        >
                            <Download size={16} />
                            Download Resume
                        </a>
                    </div>
                </nav>
            )}
        </header>
    );
}
