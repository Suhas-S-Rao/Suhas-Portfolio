import type { IconKey } from "@/constants/icons";

// Shared intro structure used by every page.
export interface Intro {
    title: string;
    subtitle?: string;
    description?: string;
    illustration?: string;
    quote?: string;
}

export interface InfoCard {
    title: string;
    description: string;
    icon: IconKey;
}

export interface Button {
    label: string;
    href: string;
}

// -----------------------------------------------------------------------------
// Home
// -----------------------------------------------------------------------------

export interface HomeHero extends Omit<Intro, "title"> {
    heading: string[];
    primaryButton: Button;
    secondaryButton?: Button;
}

export interface HomeData {
    hero: HomeHero;
    roles: InfoCard[];
}

// -----------------------------------------------------------------------------
// About
// -----------------------------------------------------------------------------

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
    highlights: InfoCard[];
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

export interface ExperienceData {
    intro: Intro;
    experiences: ExperienceItem[];
    achievements: InfoCard[];
}

// -----------------------------------------------------------------------------
// Leadership
// -----------------------------------------------------------------------------

export interface LeadershipData {
    intro: Intro;
    skills: InfoCard[];
}

// -----------------------------------------------------------------------------
// Product
// -----------------------------------------------------------------------------

export interface ProductStage {
    label: string;
    icon: IconKey;
}

export interface ProductContribution {
    title: string;
    description: string;
    category: string;
    status: "Completed" | "In Progress";
    icon: IconKey;
    href?: string;
}

export interface ProductData {
    intro: Intro;
    steps: InfoCard[];
    stages: ProductStage[];
    contributions: ProductContribution[];
}

// -----------------------------------------------------------------------------
// Projects
// -----------------------------------------------------------------------------

export type ProjectCategory = "Desktop" | "Web" | "Others";

export interface Project {
    title: string;
    category: ProjectCategory;
    description: string;
    technologies: string[];
    image: string;
    primaryButton: Button;
    secondaryButton?: Button;
    features?: string[];
    status: "Completed" | "In Progress";
    year: string;
    responsibilities: string[];
    outcomes?: string[];
}

export interface OtherProject {
    title: string;
    icon: IconKey;
    href: string;
}

export interface ProjectsData {
    intro: Intro;
    categories: ProjectCategory[];
    projects: Project[];
    otherProjects: OtherProject[];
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
    skills: LeadershipSkillItem[];
}

// -----------------------------------------------------------------------------
// Contact
// -----------------------------------------------------------------------------

export interface ContactDetail {
    title: string;
    value: string;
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

export interface NavigationItem {
    label: string;
    href: string;
    id: string;
}
