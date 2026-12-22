import { leadershipData } from "@/lib/data";
import type { LeadershipData } from "@/types/types";
import { useState } from "react";
import DynamicIcon from "../common/DynamicIcon";
import PageBackground from "../common/PageBackground";
import PageHeader from "../common/PageHeader";
import Quote from "../common/Quote";
import InfoCard from "../common/InfoCard";

const LeadershipPage = () => {
    const [{ intro, skills }] = useState<LeadershipData>(leadershipData);
    return (
        <>
            <PageBackground src={intro.illustration} />
            <div className="page-container mx-auto max-w-7xl space-y-5 px-5 pt-10 sm:px-8 sm:pt-14 lg:px-10">
                <PageHeader
                    title={intro.title}
                    description={intro.description}
                />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {skills.map((skill) => (
                        <InfoCard key={skill.title} details={skill} />
                    ))}
                </div>
                {intro.quote && (
                    <Quote text={intro.quote} position="relative" />
                )}
            </div>
        </>
    );
};

export default LeadershipPage;
