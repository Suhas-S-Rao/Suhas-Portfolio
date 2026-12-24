import { z } from "zod";
import { ICONS, type IconKey } from "@/constants/icons";
import type {
    HomeData,
    AboutData,
    ExperienceData,
    LeadershipData,
    ProductData,
    ProjectsData,
    SkillsData,
    ContactData,
} from "./types";

// -----------------------------------------------------------------------------
// Common
// -----------------------------------------------------------------------------

export const iconSchema = z.custom<IconKey>(
    (value) =>
        typeof value === "string" &&
        Object.prototype.hasOwnProperty.call(ICONS, value),
    "Invalid icon",
);

export const introSchema = z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string().optional(),
    illustration: z.string().optional(),
    quote: z.string().optional(),
});

export const buttonSchema = z.object({
    label: z.string(),
    href: z.string(),
});

export const infoCardSchema = z.object({
    title: z.string(),
    description: z.string(),
    icon: iconSchema,
});

// -----------------------------------------------------------------------------
// Home
// -----------------------------------------------------------------------------

export const homeSchema = z.object({
    hero: introSchema.omit({ title: true }).extend({
        heading: z.array(z.string()),
        primaryButton: buttonSchema,
        secondaryButton: buttonSchema,
    }),
    roles: z.array(infoCardSchema),
}) satisfies z.ZodType<HomeData>;

// -----------------------------------------------------------------------------
// About
// -----------------------------------------------------------------------------

export const journeyItemSchema = z.object({
    period: z.string(),
    role: z.string(),
    description: z.string(),
});

export const educationItemSchema = z.object({
    title: z.string(),
    description: z.string(),
    note: z.string(),
    icon: iconSchema,
});

export const aboutSchema = z.object({
    intro: introSchema.extend({
        resume: z.string(),
    }),
    highlights: z.array(infoCardSchema),
    journey: z.array(journeyItemSchema),
    education: z.array(educationItemSchema),
}) satisfies z.ZodType<AboutData>;

// -----------------------------------------------------------------------------
// Experience
// -----------------------------------------------------------------------------

export const experienceItemSchema = z.object({
    company: z.string(),
    role: z.string(),
    location: z.string(),
    period: z.string(),
    logo: z.string(),
    responsibilities: z.array(z.string()),
});

export const experienceSchema = z.object({
    intro: introSchema,
    experiences: z.array(experienceItemSchema),
    achievements: z.array(infoCardSchema),
}) satisfies z.ZodType<ExperienceData>;

// -----------------------------------------------------------------------------
// Leadership
// -----------------------------------------------------------------------------

export const leadershipSchema = z.object({
    intro: introSchema,
    skills: z.array(infoCardSchema),
}) satisfies z.ZodType<LeadershipData>;

// -----------------------------------------------------------------------------
// Product
// -----------------------------------------------------------------------------

export const productStageSchema = z.object({
    label: z.string(),
    icon: iconSchema,
});

export const productContributionSchema = z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(["Completed", "In Progress"]),
    category: z.string(),
    icon: iconSchema,
    href: z.string().optional(),
});

export const productSchema = z.object({
    intro: introSchema,
    steps: z.array(infoCardSchema),
    stages: z.array(productStageSchema),
    contributions: z.array(productContributionSchema),
}) satisfies z.ZodType<ProductData>;

// -----------------------------------------------------------------------------
// Projects
// -----------------------------------------------------------------------------

export const projectCategorySchema = z.enum(["Desktop", "Web", "Others"]);

export const projectSchema = z.object({
    title: z.string(),
    category: projectCategorySchema,
    description: z.string(),
    technologies: z.array(z.string()),
    image: z.string(),
    primaryButton: buttonSchema,
    secondaryButton: buttonSchema.optional(),
    features: z.array(z.string()).optional(),
    status: z.enum(["Completed", "In Progress"]),
    year: z.string(),
    responsibilities: z.array(z.string()),
    outcomes: z.array(z.string()).optional(),
});

const otherProjectSchema = z.object({
    title: z.string(),
    icon: iconSchema,
    href: z.string(),
});

export const projectsSchema = z.object({
    intro: introSchema,
    categories: z.array(projectCategorySchema),
    projects: z.array(projectSchema),
    otherProjects: z.array(otherProjectSchema),
}) satisfies z.ZodType<ProjectsData>;

// -----------------------------------------------------------------------------
// Skills
// -----------------------------------------------------------------------------

export const skillCategorySchema = z.object({
    title: z.string(),
    icon: iconSchema,
    skills: z.array(z.string()),
});

export const leadershipSkillItemSchema = z.object({
    title: z.string(),
});

export const skillsSchema = z.object({
    intro: introSchema,
    categories: z.array(skillCategorySchema),
    skills: z.array(leadershipSkillItemSchema),
}) satisfies z.ZodType<SkillsData>;

// -----------------------------------------------------------------------------
// Contact
// -----------------------------------------------------------------------------

export const contactDetailSchema = z.object({
    title: z.string(),
    value: z.string(),
    icon: iconSchema,
});

export const contactSocialSchema = z.object({
    title: z.string(),
    icon: iconSchema,
    href: z.string(),
});

export const contactFormSchema = z.object({
    namePlaceholder: z.string(),
    emailPlaceholder: z.string(),
    subjectPlaceholder: z.string(),
    messagePlaceholder: z.string(),
    buttonLabel: z.string(),
});

export const contactSchema = z.object({
    intro: introSchema,
    details: z.array(contactDetailSchema),
    socials: z.array(contactSocialSchema),
    form: contactFormSchema,
    closingMessage: z.string(),
}) satisfies z.ZodType<ContactData>;
