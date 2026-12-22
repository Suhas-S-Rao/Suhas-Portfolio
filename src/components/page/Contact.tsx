"use client";

import { contactData } from "@/lib/data";
import type { ContactData } from "@/types/types";
import { useState } from "react";
import DynamicIcon from "../common/DynamicIcon";
import PageBackground from "../common/PageBackground";
import PageHeader from "../common/PageHeader";

const ContactPage = () => {
    const [{ intro, details, socials, form, closingMessage }] =
        useState<ContactData>(contactData);
    return (
        <div className="relative isolate min-h-[calc(100dvh-68px)]">
            <PageBackground src={intro.illustration} />
            <div className="page-container mx-auto max-w-7xl px-5 pt-10 pb-14 sm:px-8 sm:pt-14 lg:px-10">
                <PageHeader
                    title={intro.title}
                    description={intro.description}
                />
                <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="rounded-2xl border border-sky-100 bg-white/75 p-5 shadow-sm backdrop-blur-md sm:p-6">
                        <div className="flex flex-col">
                            {details.map((detail) => (
                                <div className="flex items-start gap-5 border-b border-sky-100 py-5 last:border-b-0">
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-sky-100 bg-sky-100/70 text-sky-600">
                                        <DynamicIcon
                                            name={detail.icon}
                                            size={30}
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-lg font-bold text-blue-950">
                                            {detail.title}
                                        </h3>
                                        <p className="mt-1 text-base text-slate-600">
                                            {detail.value}
                                        </p>
                                        <p className="mt-2 text-sm text-slate-500">
                                            {detail.note}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-sky-100 pt-5">
                            {socials.map((social) => (
                                <a
                                    key={social.title}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.title}
                                    className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 transition hover:text-sky-500"
                                >
                                    <DynamicIcon name={social.icon} size={19} />
                                    {social.title}
                                </a>
                            ))}
                        </div>
                    </div>
                    <form
                        className="flex flex-col gap-4 rounded-2xl border border-sky-100 bg-white/75 p-6 shadow-sm backdrop-blur-md sm:p-8"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder={form.namePlaceholder}
                            className="h-14 w-full rounded-xl border border-sky-200 bg-white/50 px-5 text-sm text-slate-700 transition outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                        />

                        <input
                            type="email"
                            name="email"
                            required
                            placeholder={form.emailPlaceholder}
                            className="h-14 w-full rounded-xl border border-sky-200 bg-white/50 px-5 text-sm text-slate-700 transition outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                        />

                        <input
                            type="text"
                            name="subject"
                            placeholder={form.subjectPlaceholder}
                            className="h-14 w-full rounded-xl border border-sky-200 bg-white/50 px-5 text-sm text-slate-700 transition outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                        />

                        <textarea
                            name="message"
                            required
                            rows={5}
                            placeholder={form.messagePlaceholder}
                            className="w-full resize-y rounded-xl border border-sky-200 bg-white/50 px-5 py-4 text-sm text-slate-700 transition outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                        />

                        <button
                            type="submit"
                            className="flex h-14 items-center justify-center gap-3 rounded-xl bg-sky-500 px-6 text-sm font-semibold text-white shadow-md shadow-sky-200 transition hover:bg-sky-600"
                        >
                            {form.buttonLabel}
                            <DynamicIcon name="send" size={20} />
                        </button>
                    </form>{" "}
                </div>

                <div className="mt-12 flex justify-end py-8">
                    <p className="max-w-sm text-center text-xl leading-relaxed font-semibold text-sky-600 italic sm:text-2xl">
                        {closingMessage}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
