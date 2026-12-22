import about from "@/data/about.json";
import contact from "@/data/contact.json";
import experience from "@/data/experience.json";
import home from "@/data/home.json";
import leadership from "@/data/leadership.json";
import navigation from "@/data/navigation.json";
import product from "@/data/product.json";
import project from "@/data/project.json";
import site from "@/data/site.json";
import skills from "@/data/skills.json";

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

export const siteData = site;
export const navigationData = navigation;
export const homeData = home as HomeData;
export const aboutData = about as AboutData;
export const experienceData = experience as ExperienceData;
export const projectData = project as ProjectsData;
export const leadershipData = leadership as LeadershipData;
export const productData = product as ProductData;
export const skillsData = skills as SkillsData;
export const contactData = contact as ContactData;
