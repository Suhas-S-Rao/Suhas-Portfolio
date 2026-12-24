import { homeData } from "@/lib/data";
import type { HomeData } from "@/types/types";
import Link from "next/link";
import { useState } from "react";
import BackgroundBlur from "../common/BackgroundBlur";
import DynamicIcon from "../common/DynamicIcon";
import PageBackground from "../common/PageBackground";

const Hero = () => {
    const [{ hero, roles }] = useState<HomeData>(homeData);

    return (
        <>
            <PageBackground src={hero.illustration} />
            <div className="m-0 flex h-full max-w-2xl flex-col gap-10 p-10 sm:mx-auto sm:items-center sm:px-8 sm:pt-14 lg:mx-25 lg:items-start lg:gap-4 lg:px-10">
                <BackgroundBlur>
                    <h1 className="text-3xl leading-[1.2] font-bold text-black sm:text-4xl lg:text-5xl">
                        {hero.heading.map((line, index) => (
                            <span key={`${line}-${index}`} className="block">
                                {line}
                            </span>
                        ))}
                    </h1>
                    <p className="text-xl leading-[1.2] font-bold tracking-wide text-slate-600">
                        {hero.subtitle}
                    </p>
                    <p className="base w-full text-sm leading-7 font-medium text-slate-900 md:text-base">
                        {hero.description}
                    </p>
                    <div className="flex w-full flex-wrap items-center gap-3">
                        <Link
                            href={hero.primaryButton.href}
                            className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-sky-200 transition hover:bg-sky-600"
                        >
                            {hero.primaryButton.label}
                            <DynamicIcon name="arrow-right" size={16} />
                        </Link>

                        <a
                            href={hero.secondaryButton.href}
                            download
                            className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-600"
                        >
                            <DynamicIcon name="download" size={16} />
                            {hero.secondaryButton.label}
                        </a>
                    </div>
                </BackgroundBlur>
                <div className="grid w-full grid-cols-2 gap-3">
                    {roles.map((role) => (
                        <BackgroundBlur key={role.title}>
                            <div className="flex flex-col gap-3 lg:flex-row">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-sky-600">
                                    <DynamicIcon
                                        size={24}
                                        strokeWidth={2}
                                        name={role.icon}
                                    />
                                </div>
                                <div className="min-w-0 space-y-1">
                                    <h3 className="text-sm font-bold text-black">
                                        {role.title}
                                    </h3>
                                    <p className="text-sm font-medium text-slate-900">
                                        {role.description}
                                    </p>
                                </div>
                            </div>
                        </BackgroundBlur>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Hero;
