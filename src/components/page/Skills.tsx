import { skillsData } from "@/lib/data";
import type { SkillsData } from "@/types/types";
import { useState } from "react";
import DynamicIcon from "../common/DynamicIcon";
import PageBackground from "../common/PageBackground";
import PageHeader from "../common/PageHeader";
import Quote from "../common/Quote";
import SectionHeader from "../common/SectionHeader";

const SkillsPage = () => {
    const [{ intro, categories, leadership }] =
        useState<SkillsData>(skillsData);
    return (
        <>
            <PageBackground src={intro.illustration} />
            <div className="page-container mx-auto flex max-w-7xl flex-col gap-8 px-5 pt-10 sm:px-8 sm:pt-14 lg:px-10">
                <PageHeader title={intro.title} subtitle={intro.subtitle} />
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {categories.map((category) => (
                        <article
                            key={category.title}
                            className="rounded-2xl border border-sky-100 bg-white/90 p-5"
                        >
                            <div className="mb-4 flex items-center gap-5">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                                    <DynamicIcon
                                        name={category.icon}
                                        size={24}
                                    />
                                </div>
                                <h2 className="text-xl font-bold text-blue-950">
                                    {category.title}
                                </h2>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-2xl bg-sky-100 font-bold px-5 py-2.5 text-sm text-slate-900"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
                <SectionHeader title="Leadership & Management" />
                <div className="flex flex-wrap justify-between gap-4">
                    {leadership.skills.map((skill) => (
                        <span
                            key={skill.title}
                            className="rounded-full border border-sky-100 bg-white/85 px-8 py-3 text-sm font-medium text-sky-700"
                        >
                            {skill.title}
                        </span>
                    ))}
                </div>
                {intro.quote && (
                    <Quote text={intro.quote} position="relative" />
                )}
            </div>
        </>
    );
};

export default SkillsPage;
