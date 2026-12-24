"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type MouseEvent,
} from "react";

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

    const isProgrammaticScrolling = useRef(false);
    const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    const scrollToSection = useCallback((id: string, smooth = true) => {
        const section = document.getElementById(id);
        const main = document.querySelector("main");

        if (!section || !main) return;

        const mainRect = main.getBoundingClientRect();
        const sectionRect = section.getBoundingClientRect();
        const top = main.scrollTop + sectionRect.top - mainRect.top;
        if (scrollTimeout.current) {
            clearTimeout(scrollTimeout.current);
        }
        const shouldScroll = smooth && Math.abs(main.scrollTop - top) > 1;
        isProgrammaticScrolling.current = shouldScroll;
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        main.scrollTo({
            top,
            behavior: reduceMotion ? "instant" : "smooth",
        });
        window.history.replaceState(null, "", `#${id}`);
        setActiveSection(id);
        setMenuOpen(false);
    }, []);

    useEffect(() => {
        const handleLocationChange = () => {
            const id = window.location.hash.slice(1);

            if (navigation.some((item) => item.id === id)) {
                scrollToSection(id, false);
            }
        };
        handleLocationChange();
        window.addEventListener("hashchange", handleLocationChange);
        window.addEventListener("popstate", handleLocationChange);
        return () => {
            window.removeEventListener("hashchange", handleLocationChange);
            window.removeEventListener("popstate", handleLocationChange);
        };
    }, [scrollToSection]);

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
        const main = document.querySelector("main");
        if (!main) return;
        const sections = navigation
            .map((item) => document.getElementById(item.id))
            .filter((section): section is HTMLElement => !!section);

        const observer = new IntersectionObserver(
            (entries) => {
                if (isProgrammaticScrolling.current) return;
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

        const handleScroll = () => {
            if (!isProgrammaticScrolling.current) return;
            if (scrollTimeout.current) {
                clearTimeout(scrollTimeout.current);
            }
            scrollTimeout.current = setTimeout(() => {
                isProgrammaticScrolling.current = false;
            }, 150);
        };
        sections.forEach((section) => observer.observe(section));
        main.addEventListener("scroll", handleScroll);
        return () => {
            observer.disconnect();
            main.removeEventListener("scroll", handleScroll);
            if (scrollTimeout.current) {
                clearTimeout(scrollTimeout.current);
            }
        };
    }, [pathname]);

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
    };

    return (
        <header className="border-border bg-surface/95 sticky top-0 z-50 w-full border-b backdrop-blur-md">
            <div className="flex h-[var(--header-height)] w-full items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link
                    href="#hero"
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
                    {navigation.map((item) => {
                        const isActive = activeSection === item.id;

                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                onClick={(event) =>
                                    handleNavigation(event, item.id)
                                }
                                className={`rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors ${
                                    isActive
                                        ? "bg-primary-soft font-bold text-sky-600"
                                        : "hocus:bg-surface-soft hocus:text-sky-600 text-text-secondary font-medium"
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* RESUME */}
                <a
                    href="/resume.pdf"
                    download
                    className="hocus:bg-sky-800 bg-surface-soft hidden shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition lg:flex"
                >
                    <Download size={14} />
                    Resume
                </a>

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
                        {navigation.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    onClick={(event) =>
                                        handleNavigation(event, item.id)
                                    }
                                    className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                                        isActive
                                            ? "bg-surface-soft text-sky-600"
                                            : "hocus:bg-surface-soft hocus:text-sky-600 text-slate-700"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}

                        <a
                            href="/resume.pdf"
                            download
                            onClick={() => setMenuOpen(false)}
                            className="bg-surface-soft mt-2 flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white"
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
