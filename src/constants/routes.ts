export const ROUTES = {
    HOME: "/",
} as const;

export const SECTIONS = {
    HERO: "hero",
    ABOUT: "about",
    EXPERIENCE: "experience",
    PROJECTS: "projects",
    LEADERSHIP: "leadership",
    PRODUCT: "product",
    SKILLS: "skills",
    CONTACT: "contact",
} as const;

export const ANCHORS = {
    HERO: `#${SECTIONS.HERO}`,
    ABOUT: `#${SECTIONS.ABOUT}`,
    EXPERIENCE: `#${SECTIONS.EXPERIENCE}`,
    PROJECTS: `#${SECTIONS.PROJECTS}`,
    LEADERSHIP: `#${SECTIONS.LEADERSHIP}`,
    PRODUCT: `#${SECTIONS.PRODUCT}`,
    SKILLS: `#${SECTIONS.SKILLS}`,
    CONTACT: `#${SECTIONS.CONTACT}`,
} as const;
