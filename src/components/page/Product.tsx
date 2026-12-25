import { productData } from "@/lib/data";
import Link from "next/link";
import BackgroundBlur from "@/components/common/BackgroundBlur";
import DynamicIcon from "@/components/common/DynamicIcon";
import PageBackground from "@/components/common/PageBackground";
import PageHeader from "@/components/common/PageHeader";
import Quote from "@/components/common/Quote";
import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/common/PageContainer";

const ProductPage = () => {
    const { intro, steps, stages, contributions } = productData;
    return (
        <>
            <PageBackground src={intro.illustration} />
            <PageContainer>
                <PageHeader title={intro.title} subtitle={intro.subtitle} />
                <div className="grid items-center gap-8 lg:grid-cols-2">
                    <BackgroundBlur>
                        <div className="flex flex-col gap-6">
                            {steps.map((step, index) => (
                                <div
                                    key={step.title}
                                    className="relative flex items-start gap-5"
                                >
                                    <div className="bg-primary-soft/70 relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-sky-200 text-sky-600 shadow-lg">
                                        <DynamicIcon
                                            name={step.icon}
                                            size={27}
                                        />
                                    </div>
                                    {index !== steps.length - 1 && (
                                        <div className="absolute top-16 bottom-0 left-8 w-0.5 translate-y-6 bg-sky-300" />
                                    )}
                                    <div>
                                        <h3 className="text-text-primary text-lg font-bold">
                                            {step.title}
                                        </h3>
                                        <p className="text-text-secondary mt-1 text-sm leading-6">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </BackgroundBlur>
                    <div className="grid grid-cols-2 gap-4">
                        {stages.map((stage) => (
                            <div
                                key={stage.label}
                                className="bg-surface flex flex-col items-center justify-center gap-3 rounded-2xl p-6 text-center"
                            >
                                <div className="bg-primary-soft flex h-14 w-14 items-center justify-center rounded-full text-sky-600">
                                    <DynamicIcon name={stage.icon} size={26} />
                                </div>

                                <h3 className="text-text-primary text-base font-semibold">
                                    {stage.label}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>
                <SectionHeader title="Notable Product Contributions" />
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {contributions.map((item) => {
                        const cardClassName = `group rounded-2xl bg-surface p-5 ${item.href ? "transition duration-300 hocus:-translate-y-1 hocus:shadow-xl hocus:shadow-sky-300/50" : ""}`;

                        const cardDetails = (
                            <>
                                <div className="flex items-center gap-3">
                                    <div className="border-border bg-surface-soft flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-sky-600">
                                        <DynamicIcon
                                            name={item.icon}
                                            size={22}
                                        />
                                    </div>
                                    <h3 className="text-text-primary text-base font-bold md:text-lg">
                                        {item.title}
                                    </h3>
                                </div>
                                <p className="text-text-secondary mt-3 text-sm leading-6">
                                    {item.description}
                                </p>
                                <span className="bg-primary-soft text-primary-dark mt-4 inline-flex rounded-full px-4 py-2 text-xs font-semibold">
                                    {item.category}
                                </span>
                            </>
                        );
                        return item.href ? (
                            <Link
                                key={item.title}
                                href={item.href}
                                className={cardClassName}
                            >
                                {cardDetails}
                            </Link>
                        ) : (
                            <div key={item.title} className={cardClassName}>
                                {cardDetails}
                            </div>
                        );
                    })}
                </div>
                <Quote text={intro.quote} background="transparent" />
            </PageContainer>
        </>
    );
};

export default ProductPage;
