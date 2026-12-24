"use client";

import { projectData } from "@/lib/data";
import type { ProjectCategory } from "@/types/types";
import Link from "next/link";
import { useState } from "react";
import PageBackground from "../common/PageBackground";
import PageHeader from "../common/PageHeader";
import Quote from "../common/Quote";
import SectionHeader from "../common/SectionHeader";
import Tag from "../common/Tags";
import Image from "next/image";

const otherProjects = [
    { title: "API Services", icon: "⚒", href: "/projects/api" },
    { title: "UI Components", icon: "▣", href: "/projects/ui" },
    { title: "Open Source", icon: "◉", href: "/projects/open-source" },
    { title: "Personal Projects", icon: "✿", href: "/projects/personal" },
];

const Projects = () => {
    const { intro, categories, projects } = projectData;

    const [activeCategory, setActiveCategory] = useState<
        ProjectCategory | "All"
    >("All");

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((project) => project.category === activeCategory);

    return (
        <>
            <PageBackground src={intro.illustration} priority />
            <div className="page-container flex flex-col gap-5">
                <PageHeader title={intro.title} subtitle={intro.subtitle} />
                <div className="flex flex-wrap gap-2">
                    {(["All", ...categories] as const).map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            className={`rounded-full border px-7 py-3 text-sm font-medium transition duration-300 ${
                                activeCategory === category
                                    ? "bg-primary-dark border-sky-500 text-white shadow-lg shadow-sky-200"
                                    : "hocus:bg-surface bg-surface/50 text-text-secondary border-white/80 backdrop-blur-md"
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
                            className="shadow-card bg-surface/75 grid gap-6 overflow-hidden rounded-3xl p-5 backdrop-blur-xl sm:p-7 lg:grid-cols-2 lg:gap-8 lg:p-8"
                        >
                            <div className="flex flex-col justify-center space-y-5">
                                <h2 className="text-3xl font-bold tracking-tight text-blue-950">
                                    {project.title}
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((item) => (
                                        <Tag key={item} size="sm">
                                            {item}
                                        </Tag>
                                    ))}
                                </div>
                                <p className="text-text-secondary max-w-xl text-sm leading-7 sm:text-base">
                                    {project.description}
                                </p>
                                {project.features && (
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        {" "}
                                        {project.features.map((feature) => (
                                            <div
                                                key={feature}
                                                className="text-text-secondary flex items-center gap-2 text-sm"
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
                                        className="hocus:-translate-y-1 hocus:bg-sky-800 bg-surface-soft0 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-sky-200 transition"
                                    >
                                        {project.primaryButton.label} →
                                    </Link>
                                    {project.secondaryButton && (
                                        <Link
                                            href={project.secondaryButton.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="hocus:bg-surface-soft text-primary-dark rounded-full border border-sky-500 px-7 py-3.5 text-sm font-semibold transition"
                                        >
                                            {project.secondaryButton.label}
                                        </Link>
                                    )}
                                </div>
                            </div>
                            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-sky-200/80 via-blue-100 to-cyan-100">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="rounded-2xl object-contain drop-shadow-2xl"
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
                            className="hocus:-translate-y-1 hocus:border-sky-300 hocus:bg-surface border-border bg-surface/75 flex items-center gap-4 rounded-2xl border p-4 transition"
                        >
                            <span className="bg-primary-soft flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl text-sky-600">
                                {item.icon}
                            </span>

                            <span className="text-sm font-semibold text-slate-700">
                                {item.title}
                            </span>
                        </Link>
                    ))}
                </div>
                <Quote text={intro.quote} />
            </div>
        </>
    );
};

export default Projects;
