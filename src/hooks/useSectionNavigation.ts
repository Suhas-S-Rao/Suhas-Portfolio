import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { navigation } from "@/constants/navigation";
import { SECTIONS } from "@/constants/routes";

export const useSectionNavigation = () => {
    const pathname = usePathname();
    const [activeSection, setActiveSection] = useState<string>(SECTIONS.HERO);
    const isProgrammaticScrolling = useRef<boolean>(false);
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

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        const shouldScroll =
            smooth && !reduceMotion && Math.abs(main.scrollTop - top) > 1;

        isProgrammaticScrolling.current = true;

        if (!shouldScroll) {
            scrollTimeout.current = setTimeout(() => {
                isProgrammaticScrolling.current = false;
            }, 150);
        }
        main.scrollTo({
            top,
            behavior: shouldScroll ? "smooth" : "instant",
        });

        window.history.replaceState(null, "", `#${id}`);
        setActiveSection(id);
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

    return {
        activeSection,
        scrollToSection,
    };
};
