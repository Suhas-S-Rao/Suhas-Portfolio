import { aboutData } from "@/lib/data";
import type { AboutData } from "@/types/types";
import { useState } from "react";
import BackgroundBlur from "../common/BackgroundBlur";
import DynamicIcon from "../common/DynamicIcon";
import InfoCard from "../common/InfoCard";
import PageBackground from "../common/PageBackground";
import PageHeader from "../common/PageHeader";
import Quote from "../common/Quote";
import SectionHeader from "../common/SectionHeader";

export default function About() {
    const [{ intro, highlights, journey, education }] =
        useState<AboutData>(aboutData);
    return (
        <>
            <PageBackground src={intro.illustration} />
            <div className="page-container mx-auto max-w-7xl space-y-5 pt-10 sm:pt-14">
                <PageHeader
                    title={intro.title}
                    subtitle={intro.subtitle}
                    description={intro.description}
                    button={{
                        label: "Download Resume",
                        href: intro.resume ?? "",
                        download: true,
                        icon: "download",
                    }}
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                    {highlights.map((item) => (
                        <InfoCard key={item.title} details={item} />
                    ))}
                </div>
                <SectionHeader title="My Journey" />
                <div className="grid grid-cols-1 items-center justify-center gap-8 lg:grid-cols-[3fr_1fr]">
                    <BackgroundBlur>
                        <div className="relative">
                            <div className="absolute top-2 bottom-5 left-3 w-px -translate-x-1/2 bg-sky-200" />
                            <div className="space-y-10">
                                {journey.map((item) => (
                                    <article
                                        key={`${item.period}-${item.role}`}
                                        className="flex gap-4"
                                    >
                                        <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-sky-400 bg-white text-sky-500">
                                            <DynamicIcon
                                                name="circle-dot"
                                                size={16}
                                            />
                                        </div>
                                        <div className="min-w-0 pb-1">
                                            <p className="text-sm font-bold text-sky-600 sm:text-base">
                                                {item.period}
                                            </p>
                                            <h3 className="mt-1 text-sm font-bold text-black sm:text-base">
                                                {item.role}
                                            </h3>
                                            <p className="mt-1 max-w-2xl text-xs leading-6 text-slate-800 sm:text-sm">
                                                {item.description}
                                            </p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </BackgroundBlur>
                    {intro.quote && (
                        <Quote
                            text={intro.quote}
                            background="white-transparent"
                            position="relative"
                        />
                    )}
                </div>
                <SectionHeader title="Education" />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                    {education.map((item) => (
                        <InfoCard key={item.title} details={item} />
                    ))}
                </div>
            </div>
        </>
    );
}
