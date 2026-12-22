import type { IconKey } from "@/constants/icons";

// Shared intro structure used by every page.
export interface Intro {
    title: string;
    subtitle?: string;
    description?: string;
    resume?: string;
    illustration: string;
    caption?: string;
    quote?: string;
}

// -----------------------------------------------------------------------------
// Home
// -----------------------------------------------------------------------------

export interface HomeButton {
    label: string;
    href: string;
}

export interface HomeHero extends Omit<Intro, "title"> {
    heading: string[];
    primaryButton: HomeButton;
    secondaryButton: HomeButton;
}

export interface Statistic {
    value: string;
    label: string;
}

export interface Role {
    title: string;
    description: string;
    icon: IconKey;
}

export interface HomeData {
    hero: HomeHero;
    statistics: Statistic[];
    roles: Role[];
}

// -----------------------------------------------------------------------------
// About
// -----------------------------------------------------------------------------

export interface AboutHighlight {
    title: string;
    description: string;
    icon: IconKey;
}

export interface JourneyItem {
    period: string;
    role: string;
    description: string;
}

export interface EducationItem {
    title: string;
    description: string;
    note: string;
    icon: IconKey;
}

export interface AboutData {
    intro: Intro;
    highlights: AboutHighlight[];
    journey: JourneyItem[];
    education: EducationItem[];
}

// -----------------------------------------------------------------------------
// Experience
// -----------------------------------------------------------------------------

export interface ExperienceItem {
    company: string;
    role: string;
    location: string;
    period: string;
    logo: string;
    responsibilities: string[];
}

export interface Achievement {
    title: string;
    description: string;
    icon: IconKey;
}

export interface ExperienceData {
    intro: Intro;
    experiences: ExperienceItem[];
    achievements: Achievement[];
    illustration: string;
}

// -----------------------------------------------------------------------------
// Leadership
// -----------------------------------------------------------------------------

/** A detailed leadership capability shown with a description and icon. */
export interface LeadershipCapability {
    title: string;
    description: string;
    icon: IconKey;
}

export interface LeadershipData {
    intro: Intro;
    skills: LeadershipCapability[];
}

// -----------------------------------------------------------------------------
// Product
// -----------------------------------------------------------------------------

export interface ProductStep {
    title: string;
    description: string;
    icon: IconKey;
}

export interface ProductStage {
    label: string;
    icon: IconKey;
}

export interface ProductContribution {
    title: string;
    description: string;
    category: string;
    icon: IconKey;
    href?: string;
}

export interface ProductData {
    intro: Intro;
    steps: ProductStep[];
    stages: ProductStage[];
    contributions: ProductContribution[];
}

// -----------------------------------------------------------------------------
// Projects
// -----------------------------------------------------------------------------

export type ProjectCategory = "All" | "Desktop" | "Web" | "Others";

export interface ProjectButton {
    label: string;
    href: string;
}

export interface ProjectFeature {
    label: string;
    icon: IconKey;
}

export interface Project {
    title: string;
    category: ProjectCategory;
    description: string;
    technologies: string[];
    image: string;
    primaryButton: ProjectButton;
    secondaryButton?: ProjectButton;
    features?: ProjectFeature[];
}

export interface ProjectsData {
    intro: {
        title: string;
        subtitle: string;
        illustration: string;
    };
    categories: ProjectCategory[];
    projects: Project[];
}

// -----------------------------------------------------------------------------
// Skills
// -----------------------------------------------------------------------------

export interface SkillCategory {
    title: string;
    icon: IconKey;
    skills: string[];
}

/** A simple leadership skill item used in the Skills section. */
export interface LeadershipSkillItem {
    title: string;
}

export interface SkillsData {
    intro: Intro;
    categories: SkillCategory[];
    leadership: {
        title: string;
        skills: LeadershipSkillItem[];
    };
    background: string;
}

// -----------------------------------------------------------------------------
// Contact
// -----------------------------------------------------------------------------

export interface ContactDetail {
    title: string;
    value: string;
    note: string;
    icon: IconKey;
}

export interface ContactSocial {
    title: string;
    icon: IconKey;
    href: string;
}

export interface ContactForm {
    namePlaceholder: string;
    emailPlaceholder: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    buttonLabel: string;
}

export interface ContactData {
    intro: Intro;
    details: ContactDetail[];
    socials: ContactSocial[];
    form: ContactForm;
    closingMessage: string;
}
