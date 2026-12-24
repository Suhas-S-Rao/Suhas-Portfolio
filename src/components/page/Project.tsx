"use client";

import { projectData } from "@/lib/data";
import type { Project, ProjectCategory, ProjectsData } from "@/types/types";
import Link from "next/link";
import { useState } from "react";
import PageBackground from "../common/PageBackground";
import PageHeader from "../common/PageHeader";
import SectionHeader from "../common/SectionHeader";
import Tag from "../common/Tags";

const otherProjects = [
    { title: "API Services", icon: "⚒", href: "/projects/api" },
    { title: "UI Components", icon: "▣", href: "/projects/ui" },
    { title: "Open Source", icon: "◉", href: "/projects/open-source" },
    { title: "Personal Projects", icon: "✿", href: "/projects/personal" },
];

const Projects = () => {
    const [{ intro, categories, projects }] =
        useState<ProjectsData>(projectData);

    const [activeCategory, setActiveCategory] = useState<
        ProjectCategory | "All"
    >("All");

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((project) => project.category === activeCategory);

    return (
        <>
            <PageBackground src={intro.illustration} />
            <div className="page-container mx-auto flex max-w-7xl flex-col gap-5 px-5 pt-10 pb-12 sm:px-8 sm:pt-14 lg:px-10">
                <PageHeader title={intro.title} subtitle={intro.subtitle} />
                <div className="flex flex-wrap gap-2">
                    {(["All", ...categories] as const).map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            className={`rounded-full border px-7 py-3 text-sm font-medium transition duration-300 ${
                                activeCategory === category
                                    ? "border-sky-500 bg-sky-500 text-white shadow-lg shadow-sky-200"
                                    : "border-white/80 bg-white/50 text-slate-600 backdrop-blur-md hover:bg-white"
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
                <div className="flex flex-col gap-6">
                    {filteredProjects.map((project) => (
                        <article
                            key={project.title}
                            className="grid overflow-hidden rounded-3xl bg-white/75 p-5 shadow-[0_8px_35px_rgba(56,146,194,0.10)] backdrop-blur-xl sm:p-7 lg:grid-cols-2 lg:p-8"
                        >
                            <div className="flex flex-col justify-center space-y-5">
                                <h2 className="text-3xl font-bold tracking-tight text-blue-950">
                                    {project.title}
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((item) => (
                                        <Tag
                                            key={item}
                                            bg="bg-sky-100/80"
                                            color="text-slate-600"
                                            border="border border-sky-100"
                                            size="sm"
                                        >
                                            {item}
                                        </Tag>
                                    ))}
                                </div>
                                <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                                    {project.description}
                                </p>
                                {project.features && (
                                    <div className="grid grid-cols-2 gap-3">
                                        {project.features.map((feature) => (
                                            <div
                                                key={feature}
                                                className="flex items-center gap-2 text-sm text-slate-600"
                                            >
                                                <span className="text-sky-500">
                                                    ✦
                                                </span>
                                                {feature}
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <div className="flex flex-wrap gap-3">
                                    <Link
                                        href={project.primaryButton.href}
                                        className="rounded-full bg-sky-500 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-sky-200 transition hover:-translate-y-1 hover:bg-sky-600"
                                    >
                                        {project.primaryButton.label} →
                                    </Link>
                                    {project.secondaryButton && (
                                        <a
                                            href={project.secondaryButton.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="rounded-full border border-sky-500 px-7 py-3.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-50"
                                        >
                                            {project.secondaryButton.label}
                                        </a>
                                    )}
                                </div>
                            </div>
                            <div className="inset-5 rounded-2xl bg-gradient-to-br from-sky-200/80 via-blue-100 to-cyan-100">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="relative z-10 w-full rounded-2xl object-contain drop-shadow-2xl"
                                />
                            </div>
                        </article>
                    ))}
                </div>
                <SectionHeader
                    title="Other Projects"
                    btnText="View All Projects →"
                    link="/projects"
                />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {otherProjects.map((item) => (
                        <Link
                            href={item.href}
                            key={item.title}
                            className="flex items-center gap-4 rounded-2xl border border-sky-100 bg-white/75 p-4 transition hover:-translate-y-1 hover:border-sky-300 hover:bg-white"
                        >
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xl text-sky-600">
                                {item.icon}
                            </span>

                            <span className="text-sm font-semibold text-slate-700">
                                {item.title}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Projects;
