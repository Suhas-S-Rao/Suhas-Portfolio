import { ANCHORS, SECTIONS } from "@/constants/routes";
import { NavigationItem } from "@/types/types";

export const navigation: NavigationItem[] = [
    { label: "Home", href: ANCHORS.HERO, id: SECTIONS.HERO },
    { label: "About", href: ANCHORS.ABOUT, id: SECTIONS.ABOUT },
    {
        label: "Experience",
        href: ANCHORS.EXPERIENCE,
        id: SECTIONS.EXPERIENCE,
    },
    {
        label: "Projects",
        href: ANCHORS.PROJECTS,
        id: SECTIONS.PROJECTS,
    },
    {
        label: "Leadership",
        href: ANCHORS.LEADERSHIP,
        id: SECTIONS.LEADERSHIP,
    },
    {
        label: "Product",
        href: ANCHORS.PRODUCT,
        id: SECTIONS.PRODUCT,
    },
    {
        label: "Skills",
        href: ANCHORS.SKILLS,
        id: SECTIONS.SKILLS,
    },
    {
        label: "Contact",
        href: ANCHORS.CONTACT,
        id: SECTIONS.CONTACT,
    },
];
