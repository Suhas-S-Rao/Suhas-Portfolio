import { leadershipData } from "@/lib/data";
import InfoCard from "@/components/common/InfoCard";
import PageBackground from "@/components/common/PageBackground";
import PageHeader from "@/components/common/PageHeader";
import Quote from "@/components/common/Quote";
import PageContainer from "@/components/common/PageContainer";

const LeadershipPage = () => {
    const { intro, skills } = leadershipData;
    return (
        <>
            <PageBackground src={intro.illustration} />
            <PageContainer>
                <PageHeader
                    title={intro.title}
                    description={intro.description}
                    subtitle={intro.subtitle}
                />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {skills.map((skill) => (
                        <InfoCard key={skill.title} details={skill} />
                    ))}
                </div>
                <Quote text={intro.quote} />
            </PageContainer>
        </>
    );
};

export default LeadershipPage;
