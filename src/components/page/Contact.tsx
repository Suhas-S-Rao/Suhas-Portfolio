"use client";

import { contactData } from "@/lib/data";
import Link from "next/link";
import DynamicIcon from "../common/DynamicIcon";
import PageBackground from "../common/PageBackground";
import PageHeader from "../common/PageHeader";

const ContactPage = () => {
    const { intro, details, socials, form, closingMessage } = contactData;
    return (
        <>
            <PageBackground src={intro.illustration} />
            <div className="page-container">
                <PageHeader
                    title={intro.title}
                    description={intro.description}
                />
                <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="border-border bg-surface/75 rounded-2xl border p-5 shadow-sm backdrop-blur-md sm:p-6">
                        <div className="flex flex-col">
                            {details.map((detail) => (
                                <div
                                    key={detail.title}
                                    className="border-border flex items-start gap-5 border-b py-5 last:border-b-0"
                                >
                                    <div className="border-border bg-primary-soft/70 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border text-sky-600">
                                        <DynamicIcon
                                            name={detail.icon}
                                            size={30}
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-text-primary text-lg font-bold">
                                            {detail.title}
                                        </h3>
                                        {detail.title === "Email" ? (
                                            <a
                                                href={`mailto:${detail.value}`}
                                                className="hocus:text-sky-600 text-text-secondary mt-1 block text-base transition"
                                            >
                                                {detail.value}
                                            </a>
                                        ) : detail.title === "Phone" ? (
                                            <a
                                                href={`tel:${detail.value.replace(/\s+/g, "")}`}
                                                className="hocus:text-sky-600 text-text-secondary mt-1 block text-base transition"
                                            >
                                                {detail.value}
                                            </a>
                                        ) : (
                                            <p className="text-text-secondary mt-1 text-base">
                                                {detail.value}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="border-border mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 border-t pt-5">
                            {socials.map((social) => (
                                <a
                                    key={social.title}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hocus:text-sky-600 text-primary-dark inline-flex items-center gap-2 text-sm font-medium transition"
                                >
                                    <DynamicIcon name={social.icon} size={19} />
                                    {social.title}
                                </a>
                            ))}
                        </div>
                    </div>
                    <form
                        className="border-border bg-surface/75 flex flex-col gap-4 rounded-2xl border p-6 shadow-sm backdrop-blur-md sm:p-8"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        <input
                            type="text"
                            name="name"
                            maxLength={50}
                            required
                            placeholder={form.namePlaceholder}
                            className="bg-surface/50 h-14 w-full rounded-xl border border-sky-200 px-5 text-sm text-slate-700 transition outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                        />

                        <input
                            type="email"
                            name="email"
                            maxLength={254}
                            required
                            placeholder={form.emailPlaceholder}
                            className="bg-surface/50 h-14 w-full rounded-xl border border-sky-200 px-5 text-sm text-slate-700 transition outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                        />

                        <input
                            type="text"
                            name="subject"
                            maxLength={100}
                            placeholder={form.subjectPlaceholder}
                            className="bg-surface/50 h-14 w-full rounded-xl border border-sky-200 px-5 text-sm text-slate-700 transition outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                        />

                        <textarea
                            name="message"
                            required
                            rows={5}
                            maxLength={1000}
                            placeholder={form.messagePlaceholder}
                            className="bg-surface/50 w-full resize-y rounded-xl border border-sky-200 px-5 py-4 text-sm text-slate-700 transition outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                        />

                        <button
                            type="submit"
                            className="hocus:bg-sky-800 bg-surface-soft flex h-14 items-center justify-center gap-3 rounded-xl px-6 text-sm font-semibold text-white shadow-md shadow-sky-200 transition"
                        >
                            {form.buttonLabel}
                            <DynamicIcon name="send" size={20} />
                        </button>
                    </form>
                </div>

                <div className="mt-12 flex justify-end py-8">
                    <p className="max-w-sm text-right text-xl leading-relaxed font-semibold text-sky-600 italic sm:text-2xl">
                        {closingMessage}
                    </p>
                </div>
            </div>
        </>
    );
};

export default ContactPage;
