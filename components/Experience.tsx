"use client";

import { TbBriefcase, TbBuildingStore, TbMapPin, TbCalendar } from "react-icons/tb";
import { motion } from "motion/react";
import { SectionHeader } from "./ui/section-header";

const experiences = [
    {
        current: true,
        role: "Software Developer",
        company: "eDealIndia Pvt Ltd",
        date: "Mar 2026 – Present",
        location: "On Site · Pune",
        highlight: "E-commerce marketplace · Web & mobile",
        description: [
            "Developed Product, Vendor, Order Processing & User Management modules for a large-scale marketplace platform.",
            "Built RESTful APIs with NestJS & MongoDB — auth, catalog, order lifecycle, rewards & critical ops.",
            "Shipped Next.js web apps & React Native mobile features across multiple platforms.",
            "Integrated payment gateways, AWS S3, location services & third-party APIs for checkout flows.",
        ],
        technologies: ["Next.js", "NestJS", "React Native", "MongoDB", "Node.js", "AWS S3", "JWT", "RBAC"],
        icon: TbBuildingStore,
        accent: "violet",
        gradient: "from-violet-600/20 via-purple-600/5 to-transparent",
        borderGlow: "group-hover:shadow-violet-500/10 dark:group-hover:shadow-violet-500/20",
        ring: "ring-violet-500/30",
        dot: "bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.6)]",
        badge: "bg-violet-500/10 text-violet-600 dark:text-violet-300 border-violet-500/20",
        iconWrap: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
        bullet: "text-violet-500",
    },
    {
        current: false,
        role: "Full Stack Developer (Intern)",
        company: "Well Played Sports Pvt Ltd",
        date: "Jan 2025 – Sep 2025",
        location: "Remote",
        highlight: "15+ APIs · ~30% faster response",
        description: [
            "Built 15+ production RESTful APIs with Node.js, Express, Sequelize & MySQL for live cricket analytics.",
            "Engineered ball-by-ball logic handling wides, no-balls, leg byes, extras & innings transitions.",
            "Optimized SQL queries & indexing — ~30% API response time reduction under live match load.",
            "Refactored shared modules & delivered features in Agile sprints via Jira.",
        ],
        technologies: ["React", "TypeScript", "Node.js", "Express.js", "MySQL", "Sequelize", "Jira"],
        icon: TbBriefcase,
        accent: "blue",
        gradient: "from-blue-600/15 via-cyan-600/5 to-transparent",
        borderGlow: "group-hover:shadow-blue-500/10 dark:group-hover:shadow-blue-500/20",
        ring: "ring-blue-500/20",
        dot: "bg-blue-500",
        badge: "bg-blue-500/10 text-blue-600 dark:text-blue-300 border-blue-500/20",
        iconWrap: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
        bullet: "text-blue-500",
    },
    {
        current: false,
        role: "Front-End Developer",
        company: "RenuSharma Foundation",
        date: "Sep 2024 – Dec 2024",
        location: "Remote",
        highlight: "Nonprofit · Real-time data UI",
        description: [
            "Built responsive React.js web app with Node.js & Express.js backend integration.",
            "Designed accessible, consistent interfaces focused on usability & visual polish.",
            "Integrated RESTful APIs with JavaScript & MySQL for dynamic real-time data display.",
        ],
        technologies: ["React", "Node.js", "Express.js", "Tailwind CSS", "JavaScript", "MySQL"],
        icon: TbBriefcase,
        accent: "emerald",
        gradient: "from-emerald-600/15 via-teal-600/5 to-transparent",
        borderGlow: "group-hover:shadow-emerald-500/10 dark:group-hover:shadow-emerald-500/20",
        ring: "ring-emerald-500/20",
        dot: "bg-emerald-500",
        badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/20",
        iconWrap: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
        bullet: "text-emerald-500",
    },
];

const careerStats = [
    { value: "1.5", label: "Years" },
    { value: "3", label: "Companies" },
];

export default function Experience() {
    const [featured, ...rest] = experiences;

    return (
        <section className="w-full pt-4 sm:pt-6">
            <div className="premium-card px-4 sm:px-5 md:px-7 pt-4 sm:pt-5 md:pt-6 pb-4 sm:pb-5 overflow-hidden relative">
                <div className="premium-shine" />
                {/* ambient glow */}
                <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-[#c562fa]/10 blur-3xl dark:bg-violet-600/10" />
                <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-blue-500/8 blur-3xl" />

                <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6 sm:mb-8">
                    <SectionHeader
                        className="mb-0"
                        label="Career"
                        title="Work Experience"
                        description="Building scalable web & mobile products across marketplace, sports analytics & nonprofit."
                    />
                    <div className="flex gap-2 lg:mb-2 shrink-0">
                        {careerStats.map((stat) => (
                            <div
                                key={stat.label}
                                className="flex flex-col items-center px-4 py-2.5 rounded-xl pookie-inner-card backdrop-blur-sm min-w-[72px]"
                            >
                                <span className="text-lg font-bold bg-gradient-to-r from-[#c562fa] to-purple-500 dark:from-violet-400 dark:to-purple-300 bg-clip-text text-transparent">
                                    {stat.value}
                                </span>
                                <span className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                                    {stat.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Featured — current role */}
                <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className={`group relative mb-5 rounded-2xl pookie-exp-featured dark:border-violet-500/20 dark:from-violet-600/20 dark:via-purple-600/5 dark:to-transparent overflow-hidden shadow-lg shadow-[#c562fa]/10 dark:shadow-violet-500/5 ${featured.borderGlow} hover:-translate-y-0.5 transition-all duration-300`}
                >
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c562fa]/50 to-transparent" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,98,250,0.1),transparent_60%)]" />

                    <div className="relative p-4 sm:p-5 md:p-6">
                        <div className="flex flex-col gap-4 mb-5">
                            <div className="flex items-start gap-3 sm:gap-4">
                                <div className={`relative shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center border ${featured.iconWrap}`}>
                                    <featured.icon className="w-6 h-6" />
                                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-violet-500" />
                                    </span>
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-500 dark:text-violet-400">
                                            01 · Current Role
                                        </span>
                                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${featured.badge}`}>
                                            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
                                            Now
                                        </span>
                                    </div>
                                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                                        {featured.company}
                                    </h3>
                                    <p className="text-violet-600 dark:text-violet-400 font-medium text-sm mt-0.5">
                                        {featured.role}
                                    </p>
                                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1.5">
                                        {featured.highlight}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 sm:flex-col sm:items-start md:items-end shrink-0">
                                <span className="inline-flex items-center gap-1.5 text-xs pookie-meta px-3 py-1.5 rounded-lg">
                                    <TbCalendar className="w-3.5 h-3.5 text-[#c562fa]" />
                                    {featured.date}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 px-3 py-1">
                                    <TbMapPin className="w-3.5 h-3.5" />
                                    {featured.location}
                                </span>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-x-6 gap-y-2 mb-5">
                            {featured.description.map((point, i) => (
                                <div key={i} className="flex gap-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                    <span className={`mt-0.5 shrink-0 font-mono text-xs ${featured.bullet}`}>0{i + 1}</span>
                                    <span>{point}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#eadcf5] dark:border-violet-500/15">
                            {featured.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-2.5 py-1 text-[11px] font-medium rounded-lg pookie-chip hover:border-[#c562fa]/40 transition-colors"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.article>

                {/* Timeline — previous roles */}
                <div className="relative">
                    <div className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-[#c562fa]/40 via-[#eadcf5] to-transparent dark:via-neutral-700/50 hidden md:block" />

                    <div className="space-y-4">
                        {rest.map((exp, index) => (
                            <motion.article
                                key={exp.company}
                                initial={{ opacity: 0, x: -16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-30px" }}
                                transition={{ duration: 0.45, delay: index * 0.1 }}
                                className={`group relative md:ml-10 rounded-2xl pookie-inner-card dark:border-neutral-800/70 dark:bg-gradient-to-br ${exp.gradient} overflow-hidden hover:-translate-y-0.5 hover:shadow-xl ${exp.borderGlow} transition-all duration-300`}
                            >
                                <div className={`absolute left-[-31px] top-7 hidden md:flex w-3 h-3 rounded-full ${exp.dot} ring-4 ring-[#fdfcff] dark:ring-neutral-950`} />

                                <div className="p-4 sm:p-5">
                                    <div className="flex flex-col gap-3 mb-4">
                                        <div className="flex items-start gap-3">
                                            <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center border ${exp.iconWrap}`}>
                                                <exp.icon className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                                                    0{index + 2}
                                                </span>
                                                <h3 className="font-semibold text-base text-neutral-800 dark:text-neutral-100 leading-tight">
                                                    {exp.company}
                                                </h3>
                                                <p className="text-sm text-neutral-500 dark:text-neutral-400 font-medium">
                                                    {exp.role}
                                                </p>
                                                <p className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-1">
                                                    {exp.highlight}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-2 sm:flex-col sm:items-start shrink-0 text-xs text-neutral-500 dark:text-neutral-400">
                                            <span className="inline-flex items-center gap-1 pookie-meta px-2.5 py-1 rounded-lg">
                                                <TbCalendar className="w-3 h-3" />
                                                {exp.date}
                                            </span>
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1">
                                                <TbMapPin className="w-3 h-3" />
                                                {exp.location}
                                            </span>
                                        </div>
                                    </div>

                                    <ul className="space-y-2 mb-4">
                                        {exp.description.map((point, i) => (
                                            <li key={i} className="flex gap-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                                <span className={`shrink-0 mt-1.5 w-1 h-1 rounded-full ${exp.dot}`} />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="flex flex-wrap gap-1.5">
                                        {exp.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className={`px-2 py-0.5 text-[10px] font-medium rounded-md border ${exp.badge}`}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
