"use client";

import { motion } from "motion/react";
import { TbSchool, TbCertificate } from "react-icons/tb";
import { SectionHeader } from "./ui/section-header";

const education = [
    {
        degree: "Bachelor of Technology in Computer Science",
        institution: "G H Raisoni University",
        location: "Pune, India",
        period: "2022 – 2025",
        icon: TbSchool,
    },
    {
        degree: "Diploma in Computer Engineering",
        institution: "Government Polytechnic Miraj",
        location: "Miraj, India",
        period: "2019 – 2022",
        icon: TbCertificate,
    },
];

export function Education() {
    return (
        <section id="education" className="w-full py-6 sm:py-8 scroll-mt-16">
            <div className="premium-card p-4 sm:p-6 md:p-8 overflow-hidden">
                <div className="premium-shine" />
                <SectionHeader
                    label="Academics"
                    title="Education"
                    description="Strong foundation in computer science and software engineering."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="group rounded-2xl pookie-inner-card p-5 hover:border-[#c562fa]/30 dark:hover:border-violet-700/50 transition-all duration-300"
                        >
                            <div className="flex items-start gap-4">
                                <div className="shrink-0 w-10 h-10 rounded-xl bg-[#f3e8ff] dark:bg-violet-950 flex items-center justify-center text-[#c562fa] dark:text-violet-400">
                                    <edu.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-800 dark:text-neutral-100 leading-snug">
                                        {edu.degree}
                                    </h3>
                                    <p className="text-sm text-[#c562fa] dark:text-violet-400 font-medium mt-1">
                                        {edu.institution}
                                    </p>
                                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                                        <span>{edu.location}</span>
                                        <span>·</span>
                                        <span>{edu.period}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
