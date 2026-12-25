import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import PageSection from "@/components/common/PageSection";
import AboutPage from "@/components/page/About";
import ContactPage from "@/components/page/Contact";
import ExperiencePage from "@/components/page/Experience";
import HeroPage from "@/components/page/Hero";
import LeadershipPage from "@/components/page/Leadership";
import ProductPage from "@/components/page/Product";
import ProjectsPage from "@/components/page/Projects";
import SkillsPage from "@/components/page/Skills";
import { SECTIONS } from "@/constants/routes";
const App = () => {
    return (
        <div className="flex h-dvh flex-col overflow-hidden">
            <Header />
            <main className="min-h-0 flex-1 overflow-y-auto">
                <PageSection id={SECTIONS.HERO}>
                    <HeroPage />
                </PageSection>
                <PageSection id={SECTIONS.ABOUT}>
                    <AboutPage />
                </PageSection>
                <PageSection id={SECTIONS.EXPERIENCE}>
                    <ExperiencePage />
                </PageSection>
                <PageSection id={SECTIONS.PROJECTS}>
                    <ProjectsPage />
                </PageSection>
                <PageSection id={SECTIONS.LEADERSHIP}>
                    <LeadershipPage />
                </PageSection>
                <PageSection id={SECTIONS.PRODUCT}>
                    <ProductPage />
                </PageSection>
                <PageSection id={SECTIONS.SKILLS}>
                    <SkillsPage />
                </PageSection>
                <PageSection id={SECTIONS.CONTACT}>
                    <ContactPage />
                </PageSection>
                <Footer />
            </main>
        </div>
    );
};

export default App;
