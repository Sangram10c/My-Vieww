"use client";

import { motion } from "motion/react";
import Image from "next/image";

export const About = () => {
    return (
        <section className="pt-4 sm:pt-6 pb-6 sm:pb-8 w-full">
            <div className="premium-card p-4 sm:p-6 md:p-10 overflow-hidden">
                <div className="premium-shine" />
                <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#c562fa]/10 blur-3xl dark:bg-violet-600/10" />
                <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-14 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="relative aspect-[3/4] w-full max-w-[280px] sm:max-w-sm mx-auto md:mx-0"
                    >
                        <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#c562fa]/25 via-purple-400/15 to-pink-300/10 blur-2xl opacity-70" />
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#ebe0f5]/80 dark:border-white/10 shadow-2xl shadow-[#c562fa]/15 ring-1 ring-inset ring-white/30 dark:ring-white/10">
                            <Image
                                src="/MyPhoto.png"
                                alt="Sangram Chougule"
                                fill
                                quality={100}
                                sizes="(min-width: 768px) 50vw, 100vw"
                                className="object-cover object-top hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <div>
                            <span className="premium-label">About</span>
                            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                                <span className="bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-800 dark:from-white dark:via-neutral-200 dark:to-white bg-clip-text text-transparent">
                                    Sangram Chougule
                                </span>
                            </h2>
                        </div>

                        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            Software Developer with 1.5 years of experience building scalable web and mobile applications using Next.js, React.js, NestJS, Node.js, and MongoDB. Currently at <strong className="text-neutral-700 dark:text-neutral-300">eDealIndia</strong>, working on a large-scale e-commerce marketplace platform.
                        </p>

                        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            Experienced in designing RESTful APIs, developing marketplace solutions, and delivering end-to-end features across frontend, backend, and mobile platforms. I hold a B.Tech in Computer Science from G H Raisoni University (2025) and a Diploma in Computer Engineering from Government Polytechnic Miraj.
                        </p>

                        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            Driven by curiosity and a hands-on mindset — constantly exploring new tools, best practices, and real-world development. Outside of coding, you&apos;ll find me bike riding or gaming, which keeps me refreshed and fuels my problem-solving approach.
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2">
                            {["Marketplace Dev", "REST APIs", "React Native", "GenAI", "Startups"].map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1.5 text-xs font-medium rounded-full
                                    bg-gradient-to-r from-[#f3e8ff] to-[#faf5ff] dark:from-violet-950/50 dark:to-purple-950/30
                                    text-[#9333ea] dark:text-violet-300
                                    border border-[#eadcf5]/80 dark:border-violet-700/40
                                    shadow-sm shadow-[#c562fa]/5"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
