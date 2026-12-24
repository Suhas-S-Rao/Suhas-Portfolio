import about from "@/data/about.json";
import contact from "@/data/contact.json";
import experience from "@/data/experience.json";
import home from "@/data/home.json";
import leadership from "@/data/leadership.json";
import product from "@/data/product.json";
import project from "@/data/project.json";
import skills from "@/data/skills.json";
import {
    aboutSchema,
    contactSchema,
    experienceSchema,
    homeSchema,
    leadershipSchema,
    productSchema,
    projectsSchema,
    skillsSchema,
} from "@/types/schemas";

import type {
    AboutData,
    ContactData,
    ExperienceData,
    HomeData,
    LeadershipData,
    ProductData,
    ProjectsData,
    SkillsData,
} from "@/types/types";

export const homeData = homeSchema.parse(home);
export const aboutData = aboutSchema.parse(about);
export const experienceData = experienceSchema.parse(experience);
export const projectData = projectsSchema.parse(project);
export const leadershipData = leadershipSchema.parse(leadership);
export const productData = productSchema.parse(product);
export const skillsData = skillsSchema.parse(skills);
export const contactData = contactSchema.parse(contact);
