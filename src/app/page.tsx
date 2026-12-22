"use client";

import Header from "@/components/common/Header";
import Hero from "@/components/page/Hero";
import About from "@/components/page/About";
import ExperiencePage from "@/components/page/Experience";
import ProjectsPage from "@/components/page/Project";
import LeadershipPage from "@/components/page/Leadership";
import ProductPage from "@/components/page/Product";
import SkillsPage from "@/components/page/Skills";
import ContactPage from "@/components/page/Contact";

const App = () => {
    return (
        <div className="flex h-dvh flex-col overflow-hidden">
            <Header />

            <main className="min-h-0 flex-1 overflow-y-auto">
                <section
                    data-section
                    id="hero"
                    className="relative isolate min-h-[calc(100dvh-68px)]"
                >
                    <Hero />
                </section>

                <section
                    data-section
                    id="about"
                    className="relative isolate min-h-[calc(100dvh-68px)]"
                >
                    <About />
                </section>

                <section
                    data-section
                    id="experience"
                    className="relative isolate min-h-[calc(100dvh-68px)]"
                >
                    <ExperiencePage />
                </section>

                <section
                    data-section
                    id="projects"
                    className="relative isolate min-h-[calc(100dvh-68px)]"
                >
                    <ProjectsPage />
                </section>

                <section
                    data-section
                    id="leadership"
                    className="relative isolate min-h-[calc(100dvh-68px)]"
                >
                    <LeadershipPage />
                </section>

                <section
                    data-section
                    id="product"
                    className="relative isolate min-h-[calc(100dvh-68px)]"
                >
                    <ProductPage />
                </section>

                <section
                    data-section
                    id="skills"
                    className="relative isolate min-h-[calc(100dvh-68px)]"
                >
                    <SkillsPage />
                </section>

                <section
                    data-section
                    id="contact"
                    className="relative isolate min-h-[calc(100dvh-68px)]"
                >
                    <ContactPage />
                </section>
            </main>
        </div>
    );
};

export default App;
