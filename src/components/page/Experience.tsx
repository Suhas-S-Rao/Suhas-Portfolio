import { experienceData } from "@/lib/data";
import Image from "next/image";
import InfoCard from "@/components/common/InfoCard";
import PageBackground from "@/components/common/PageBackground";
import PageHeader from "@/components/common/PageHeader";
import Quote from "@/components/common/Quote";
import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/common/PageContainer";

const ExperiencePage = () => {
    const { intro, experiences, achievements } = experienceData;
    return (
        <>
            <PageBackground src={intro.illustration} />
            <PageContainer>
                <PageHeader title={intro.title} subtitle={intro.subtitle} />
                {experiences.map((item, index) => (
                    <article
                        className="shadow-card border-border bg-surface/90 rounded-2xl border p-4 transition-shadow hover:shadow-md sm:p-5"
                        key={item.company + "-" + index}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                                <h2 className="text-text-primary text-base font-bold sm:text-lg">
                                    {item.company}
                                </h2>
                                <p className="text-text-secondary mt-0.5 text-sm font-medium">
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
                        <div className="text-text-muted mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                            <span className="flex items-center gap-1.5">
                                <span className="text-sky-600">●</span>
                                {item.location}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="text-sky-600">◷</span>
                                {item.period}
                            </span>
                        </div>
                        <ul className="mt-4 space-y-1.5 border-t border-sky-50 pt-3">
                            {item.responsibilities.map(
                                (responsibility, index) => (
                                    <li
                                        key={`${item.company}-${index}`}
                                        className="text-text-secondary flex items-start gap-2 text-sm leading-6"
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
                <Quote text={intro.quote} />
            </PageContainer>
        </>
    );
};
export default ExperiencePage;
