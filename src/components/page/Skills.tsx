import { skillsData } from "@/lib/data";
import DynamicIcon from "@/components/common/DynamicIcon";
import PageBackground from "@/components/common/PageBackground";
import PageHeader from "@/components/common/PageHeader";
import Quote from "@/components/common/Quote";
import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/common/PageContainer";

const SkillsPage = () => {
    const { intro, categories, skills } = skillsData;
    return (
        <>
            <PageBackground src={intro.illustration} />
            <PageContainer className="flex flex-col gap-5">
                <PageHeader title={intro.title} subtitle={intro.subtitle} />
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {categories.map((category) => (
                        <article
                            key={category.title}
                            className="border-border bg-surface/90 rounded-2xl border p-5"
                        >
                            <div className="mb-4 flex items-center gap-5">
                                <div className="bg-primary-soft flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sky-600">
                                    <DynamicIcon
                                        name={category.icon}
                                        size={24}
                                    />
                                </div>
                                <h2 className="text-text-primary text-xl font-bold">
                                    {category.title}
                                </h2>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="border-border bg-surface/85 text-primary-dark rounded-full border px-8 py-3 text-sm font-medium"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
                <SectionHeader title="Leadership & Management" />
                <div className="flex flex-wrap gap-4">
                    {skills.map((skill) => (
                        <span
                            key={skill.title}
                            className="border-border bg-surface/85 text-primary-dark rounded-full border px-8 py-3 text-sm font-medium"
                        >
                            {skill.title}
                        </span>
                    ))}
                </div>
                <Quote text={intro.quote} />
            </PageContainer>
        </>
    );
};

export default SkillsPage;
