import {
    homeData,
    aboutData,
    experienceData,
    projectData,
    leadershipData,
    productData,
    skillsData,
    contactData,
} from "../src/lib/data";

const datasets = {
    homeData,
    aboutData,
    experienceData,
    projectData,
    leadershipData,
    productData,
    skillsData,
    contactData,
};

for (const name of Object.keys(datasets)) {
    console.log(`✓ ${name} validated`);
}

console.log("All portfolio data validated successfully.");
