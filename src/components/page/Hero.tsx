import { homeData } from "@/lib/data";
import BackgroundBlur from "@/components/common/BackgroundBlur";
import DynamicIcon from "@/components/common/DynamicIcon";
import PageBackground from "@/components/common/PageBackground";
import { ASSETS } from "@/constants/assets";

const HeroPage = () => {
    const { hero, roles } = homeData;

    return (
        <>
            <PageBackground src={hero.illustration} priority />
            <div className="mx-auto flex h-full w-full max-w-2xl flex-col gap-6 px-5 py-8 sm:items-center sm:gap-8 sm:px-8 sm:py-10 lg:mx-[clamp(2rem,7vw,6.25rem)] lg:items-start lg:gap-4 lg:px-10 lg:py-10">
                {" "}
                <BackgroundBlur>
                    <h1 className="text-text-primary text-3xl leading-[1.2] font-bold sm:text-4xl lg:text-5xl">
                        {hero.heading.map((line, index) => (
                            <span key={`${line}-${index}`} className="block">
                                {line}
                            </span>
                        ))}
                    </h1>
                    <p className="text-text-secondary text-xl leading-[1.2] font-bold tracking-wide">
                        {hero.subtitle}
                    </p>
                    <p className="w-full text-sm leading-7 font-medium text-slate-900 md:text-base">
                        {hero.description}
                    </p>
                    <div className="flex w-full flex-wrap items-center gap-3">
                        <a
                            href={hero.primaryButton.href}
                            className="hocus:bg-sky-800 bg-surface-soft inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-md shadow-sky-200 transition"
                        >
                            {hero.primaryButton.label}
                            <DynamicIcon name="arrow-right" size={16} />
                        </a>

                        <a
                            href={ASSETS.RESUME}
                            download
                            className="hocus:border-sky-400 hocus:text-sky-600 bg-surface inline-flex items-center gap-2 rounded-full border border-sky-200 px-5 py-3 text-sm font-semibold text-slate-700 transition"
                        >
                            <DynamicIcon name="download" size={16} />
                            Resume
                        </a>
                    </div>
                </BackgroundBlur>
                <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                    {roles.map((role) => (
                        <BackgroundBlur key={role.title}>
                            <div className="flex flex-col gap-3 lg:flex-row">
                                <div className="bg-surface flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sky-600">
                                    <DynamicIcon
                                        size={24}
                                        strokeWidth={2}
                                        name={role.icon}
                                    />
                                </div>
                                <div className="min-w-0 space-y-1">
                                    <h3 className="text-text-primary text-base font-bold md:text-lg">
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

export default HeroPage;
