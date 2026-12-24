import { productData } from "@/lib/data";
import PageHeader from "../common/PageHeader";
import Quote from "../common/Quote";
import Link from "next/link";
import DynamicIcon from "../common/DynamicIcon";
import PageBackground from "../common/PageBackground";
import { useState } from "react";
import type { ProductData } from "@/types/types";
import SectionHeader from "../common/SectionHeader";
import BackgroundBlur from "../common/BackgroundBlur";

const ProductPage = () => {
    const [{ intro, steps, contributions }] =
        useState<ProductData>(productData);
    return (
        <>
            <PageBackground src={intro.illustration} />
            <div className="page-container mx-auto max-w-7xl space-y-5 px-5 pt-10 sm:px-8 sm:pt-14 lg:px-10">
                <PageHeader title={intro.title} subtitle={intro.subtitle} />
                <div className="grid items-center gap-8 lg:grid-cols-2">
                    <BackgroundBlur>
                        <div className="flex flex-col gap-6">
                            {steps.map((step, index) => (
                                <div
                                    key={step.title}
                                    className="relative flex items-center gap-5"
                                >
                                    <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-sky-200 bg-sky-100/70 text-sky-600 shadow-lg">
                                        <DynamicIcon
                                            name={step.icon}
                                            size={27}
                                        />
                                    </div>
                                    {index !== productData.steps.length - 1 && (
                                        <div className="absolute top-16 left-8 h-6 w-0.5 bg-sky-300" />
                                    )}
                                    <div>
                                        <h3 className="text-lg font-bold text-blue-950">
                                            {step.title}
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-slate-600">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </BackgroundBlur>
                </div>
                <SectionHeader title="Notable Product Contributions" />
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {contributions.map((item) => {
                        const cardClassName =
                            "group rounded-2xl bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-300/50";

                        const cardDetails = (
                            <>
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sky-100 bg-sky-50 text-sky-600">
                                        <DynamicIcon
                                            name={item.icon}
                                            size={22}
                                        />
                                    </div>
                                    <h3 className="font-bold text-blue-950">
                                        {item.title}
                                    </h3>
                                </div>
                                <p className="mt-3 text-sm leading-6 text-slate-600">
                                    {item.description}
                                </p>
                                <span className="mt-4 inline-flex rounded-full bg-sky-100 px-4 py-2 text-xs font-semibold text-sky-700">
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
                <Quote
                    text={intro.quote}
                    position="relative"
                    background="transparent"
                />
            </div>
        </>
    );
};

export default ProductPage;
