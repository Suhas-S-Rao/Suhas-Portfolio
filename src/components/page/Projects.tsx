"use client";

import { projectData } from "@/lib/data";
import type { ProjectCategory } from "@/types/types";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import DynamicIcon from "@/components/common/DynamicIcon";
import PageBackground from "@/components/common/PageBackground";
import PageHeader from "@/components/common/PageHeader";
import Quote from "@/components/common/Quote";
import SectionHeader from "@/components/common/SectionHeader";
import Tag from "@/components/common/Tag";
import PageContainer from "@/components/common/PageContainer";

const ProjectsPage = () => {
    const { intro, categories, projects, otherProjects } = projectData;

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
            <PageContainer className="flex flex-col gap-5">
                <PageHeader title={intro.title} subtitle={intro.subtitle} />
                <div className="flex flex-wrap gap-2">
                    {(["All", ...categories] as const).map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            className={`rounded-full border px-7 py-3 text-sm font-medium transition duration-300 ${activeCategory === category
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
                                <h2 className="text-text-primary text-3xl font-bold tracking-tight">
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
                                {project.features && project.features.length > 0 && (
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        {project.features.map((feature) => (
                                            <div
                                                key={feature}
                                                className="text-text-secondary flex items-center gap-2 text-sm"
                                            >
                                                <span className="text-sky-600">
                                                    ✦
                                                </span>
                                                {feature}
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {(project.status || project.year) &&
                                    <div className="flex flex-wrap gap-3">
                                        {project.status &&
                                            <Tag size="sm">{project.status}</Tag>
                                        }
                                        {project.year &&
                                            <Tag size="sm">{project.year}</Tag>
                                        }
                                    </div>
                                }

                                <div className="space-y-3">
                                    <h3 className="text-text-primary text-sm font-semibold">
                                        My Responsibilities
                                    </h3>

                                    <ul className="text-text-secondary list-inside list-disc space-y-2 text-sm">
                                        {project.responsibilities.map(
                                            (item) => (
                                                <li key={item}>{item}</li>
                                            ),
                                        )}
                                    </ul>
                                </div>

                                {project.outcomes &&
                                    project.outcomes?.length > 0 && (
                                        <div className="space-y-3">
                                            <h3 className="text-text-primary text-sm font-semibold">
                                                Outcomes
                                            </h3>

                                            <ul className="text-text-secondary list-inside list-disc space-y-2 text-sm">
                                                {project.outcomes.map(
                                                    (item) => (
                                                        <li key={item}>
                                                            {item}
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        </div>
                                    )}
                            </div>
                            <div className="flex flex-col gap-5">
                                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-sky-200/80 via-blue-100 to-cyan-100">
                                    <Image
                                        src={project.image}
                                        alt=""
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="rounded-2xl object-contain drop-shadow-2xl"
                                    />
                                </div>
                                <div className="flex flex-wrap justify-between gap-3">
                                    <Link
                                        href={project.primaryButton.href}
                                        className="hocus:-translate-y-1 hocus:bg-sky-800 bg-surface-soft rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-sky-200 transition"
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
                            <span className="bg-primary-soft flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sky-600">
                                <DynamicIcon name={item.icon} size={24} />
                            </span>

                            <span className="text-sm font-semibold text-slate-700">
                                {item.title}
                            </span>
                        </Link>
                    ))}
                </div>
                <Quote text={intro.quote} />
            </PageContainer>
        </>
    );
};

export default ProjectsPage;
