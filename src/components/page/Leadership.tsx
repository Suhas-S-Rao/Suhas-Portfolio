import { leadershipData } from "@/lib/data";
import InfoCard from "../common/InfoCard";
import PageBackground from "../common/PageBackground";
import PageHeader from "../common/PageHeader";
import Quote from "../common/Quote";

const LeadershipPage = () => {
    const { intro, skills } = leadershipData;
    return (
        <>
            <PageBackground src={intro.illustration} priority />
            <div className="page-container">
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
            </div>
        </>
    );
};

export default LeadershipPage;
