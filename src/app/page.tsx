import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import AboutPage from "@/components/page/About";
import ContactPage from "@/components/page/Contact";
import ExperiencePage from "@/components/page/Experience";
import HeroPage from "@/components/page/Hero";
import LeadershipPage from "@/components/page/Leadership";
import ProductPage from "@/components/page/Product";
import ProjectsPage from "@/components/page/Project";
import SkillsPage from "@/components/page/Skills";

const App = () => {
    return (
        <div className="flex h-dvh flex-col overflow-hidden">
            <Header />

            <main className="min-h-0 flex-1 overflow-y-auto">
                <section
                    data-section
                    id="hero"
                    className="relative isolate min-h-[calc(100dvh-var(--header-height))]"
                >
                    <HeroPage />
                </section>

                <section
                    data-section
                    id="about"
                    className="relative isolate min-h-[calc(100dvh-var(--header-height))]"
                >
                    <AboutPage />
                </section>

                <section
                    data-section
                    id="experience"
                    className="relative isolate min-h-[calc(100dvh-var(--header-height))]"
                >
                    <ExperiencePage />
                </section>

                <section
                    data-section
                    id="projects"
                    className="relative isolate min-h-[calc(100dvh-var(--header-height))]"
                >
                    <ProjectsPage />
                </section>

                <section
                    data-section
                    id="leadership"
                    className="relative isolate min-h-[calc(100dvh-var(--header-height))]"
                >
                    <LeadershipPage />
                </section>

                <section
                    data-section
                    id="product"
                    className="relative isolate min-h-[calc(100dvh-var(--header-height))]"
                >
                    <ProductPage />
                </section>

                <section
                    data-section
                    id="skills"
                    className="relative isolate min-h-[calc(100dvh-var(--header-height))]"
                >
                    <SkillsPage />
                </section>

                <section
                    data-section
                    id="contact"
                    className="relative isolate min-h-[calc(100dvh-var(--header-height))]"
                >
                    <ContactPage />
                </section>
                <Footer />
            </main>
        </div>
    );
};

export default App;
