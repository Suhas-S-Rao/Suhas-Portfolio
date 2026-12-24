import about from "@/data/about.json";
import contact from "@/data/contact.json";
import experience from "@/data/experience.json";
import home from "@/data/home.json";
import leadership from "@/data/leadership.json";
import product from "@/data/product.json";
import project from "@/data/project.json";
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

export const homeData: HomeData = home as HomeData;
export const aboutData: AboutData = about as AboutData;
export const experienceData: ExperienceData = experience as ExperienceData;
export const projectData: ProjectsData = project as ProjectsData;
export const leadershipData: LeadershipData = leadership as LeadershipData;
export const productData: ProductData = product as ProductData;
export const skillsData: SkillsData = skills as SkillsData;
export const contactData: ContactData = contact as ContactData;
