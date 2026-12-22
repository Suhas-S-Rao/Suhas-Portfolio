import { experienceData } from "@/lib/data";
import type { ExperienceData } from "@/types/types";
import Image from "next/image";
import { useState } from "react";
import InfoCard from "../common/InfoCard";
import PageBackground from "../common/PageBackground";
import PageHeader from "../common/PageHeader";
import Quote from "../common/Quote";
import SectionHeader from "../common/SectionHeader";

export default function ExperiencePage() {
    const [{ intro, experiences, achievements }] =
        useState<ExperienceData>(experienceData);
    return (
        <>
            <PageBackground src={intro.illustration} />
            <div className="page-container mx-auto max-w-7xl space-y-5 px-5 pt-10 sm:px-8 sm:pt-14 lg:px-10">
                <PageHeader title={intro.title} subtitle={intro.subtitle} />
                {experiences.map((item) => (
                    <article
                        className="rounded-2xl border border-sky-100 bg-white/90 p-4 shadow-[0_4px_18px_rgba(30,64,100,0.06)] transition-shadow hover:shadow-md sm:p-5"
                        key={item.company}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                                <h2 className="text-base font-bold text-slate-800 sm:text-lg">
                                    {item.company}
                                </h2>
                                <p className="mt-0.5 text-sm font-medium text-slate-600">
                                    {item.role}
                                </p>
                            </div>
                            <div className="relative h-10 w-28 shrink-0 sm:h-12 sm:w-32">
                                <Image
                                    src={item.logo}
                                    alt={`${item.company} logo`}
                                    fill
                                    sizes="128px"
                                    className="object-contain object-right"
                                />
                            </div>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                            <span className="flex items-center gap-1.5">
                                <span className="text-sky-500">●</span>
                                {item.location}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="text-sky-500">◷</span>
                                {item.period}
                            </span>
                        </div>
                        <ul className="mt-4 space-y-1.5 border-t border-sky-50 pt-3">
                            {item.responsibilities.map(
                                (responsibility, index) => (
                                    <li
                                        key={`${item.company}-${index}`}
                                        className="flex items-start gap-2 text-xs leading-5 text-slate-600 sm:text-sm"
                                    >
                                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                                        <span>{responsibility}</span>
                                    </li>
                                ),
                            )}
                        </ul>
                    </article>
                ))}
                <SectionHeader title="Key Achievements" />
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                    {achievements.map((item) => (
                        <InfoCard key={item.title} details={item} />
                    ))}
                </div>
                {intro.quote && (
                    <Quote text={intro.quote} position="relative" />
                )}
            </div>
        </>
    );
}
