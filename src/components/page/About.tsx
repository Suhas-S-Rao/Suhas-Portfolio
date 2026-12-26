import { aboutData } from "@/lib/data";
import BackgroundBlur from "@/components/common/BackgroundBlur";
import DynamicIcon from "@/components/common/DynamicIcon";
import InfoCard from "@/components/common/InfoCard";
import PageBackground from "@/components/common/PageBackground";
import PageHeader from "@/components/common/PageHeader";
import Quote from "@/components/common/Quote";
import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/common/PageContainer";
import { ASSETS } from "@/constants/assets";

const AboutPage = () => {
    const { intro, highlights, journey, education } = aboutData;
    return (
        <>
            <PageBackground src={intro.illustration} />
            <PageContainer>
                <PageHeader
                    title={intro.title}
                    subtitle={intro.subtitle}
                    description={intro.description}
                    button={{
                        label: "Download Resume",
                        href: ASSETS.RESUME,
                        download: true,
                        icon: "download",
                    }}
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                    {highlights.map((item) => (
                        <InfoCard
                            key={item.title}
                            details={item}
                            background="blur"
                        />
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
                                        <div className="bg-surface relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-sky-400 text-sky-600">
                                            <DynamicIcon
                                                name="circle-dot"
                                                size={16}
                                            />
                                        </div>
                                        <div className="min-w-0 pb-1">
                                            <p className="text-sm font-bold text-sky-600 sm:text-base">
                                                {item.period}
                                            </p>
                                            <h3 className="text-text-primary mt-1 text-base font-bold md:text-lg">
                                                {item.role}
                                            </h3>
                                            <p className="text-text-primary mt-1 max-w-2xl text-sm leading-6">
                                                {item.description}
                                            </p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </BackgroundBlur>
                    <Quote text={intro.quote} background="white-transparent" />
                </div>
                <SectionHeader title="Education" />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                    {education.map((item) => (
                        <InfoCard
                            key={item.title}
                            details={item}
                            background="blur"
                        />
                    ))}
                </div>
            </PageContainer>
        </>
    );
};
export default AboutPage;
