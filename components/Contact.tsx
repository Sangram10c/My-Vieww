"use client";

import { useState } from "react";
import Link from "next/link";
import { TbBrandGithub, TbBrandLinkedin, TbCopy, TbCheck, TbBrandInstagram, TbPhone } from "react-icons/tb";
import { motion } from "motion/react";
import { SectionHeader } from "./ui/section-header";
import { SITE } from "@/lib/constants";

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(SITE.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const links = [
        { href: SITE.instagram, icon: TbBrandInstagram, label: "@saangram_", color: "hover:border-pink-300 hover:text-pink-600 dark:hover:border-pink-800 dark:hover:text-pink-400" },
        { href: SITE.linkedin, icon: TbBrandLinkedin, label: "LinkedIn", color: "hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-800 dark:hover:text-blue-400" },
        { href: SITE.github, icon: TbBrandGithub, label: "GitHub", color: "hover:border-neutral-400 hover:text-neutral-800 dark:hover:border-neutral-500 dark:hover:text-white" },
    ];

    return (
        <section className="py-6 sm:py-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                viewport={{ once: true }}
                className="premium-card p-4 sm:p-6 md:p-8 overflow-hidden"
            >
                <div className="premium-shine" />
                <div className="relative">
                <SectionHeader
                    label="Connect"
                    title="Get In Touch"
                    description="Open to full-time roles, freelance projects, and interesting collaborations. Let's build something great."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="premium-inner p-5">
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Email</p>
                        <div className="flex items-center gap-2 flex-wrap">
                            <a
                                href={`mailto:${SITE.email}`}
                                className="text-sm sm:text-base text-neutral-800 dark:text-neutral-100 font-medium hover:text-violet-600 dark:hover:text-violet-400 transition-colors break-all"
                            >
                                {SITE.email}
                            </a>
                            <button
                                onClick={handleCopy}
                                className="min-h-10 min-w-10 flex items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 transition-colors"
                                title="Copy email"
                            >
                                {copied ? <TbCheck className="text-emerald-500 w-4 h-4" /> : <TbCopy className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    <div className="premium-inner p-5">
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Phone</p>
                        <a
                            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                            className="flex items-center gap-2 text-neutral-800 dark:text-neutral-100 font-medium hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                        >
                            <TbPhone className="w-4 h-4" />
                            {SITE.phone}
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                    {links.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            className={`flex items-center justify-center sm:justify-start gap-2 px-4 py-3 rounded-xl premium-inner text-neutral-700 dark:text-neutral-200 transition-all duration-200 ${link.color}`}
                        >
                            <link.icon className="text-lg" />
                            <span className="font-medium text-sm">{link.label}</span>
                        </Link>
                    ))}
                </div>
                </div>
            </motion.div>
        </section>
    );
}
