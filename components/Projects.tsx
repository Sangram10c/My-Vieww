"use client";

import Image from "next/image";
import Link from "next/link";
import {
    TbBrandNextjs,
    TbBrandReact,
    TbBrandTailwind,
    TbBrandTypescript,
    TbBrandFramerMotion,
    TbBrandPrisma,
    TbBrandMongodb,
    TbBrandRedux,
    TbBrandNodejs,
    TbDatabase,
    TbBrandGithub,
    TbExternalLink,
    TbChartBar,
} from "react-icons/tb";
import { SiExpress, SiAxios, SiNestjs, SiPython } from "react-icons/si";
import { FaGlobe } from "react-icons/fa";
import { motion } from "motion/react";
import { SectionHeader } from "./ui/section-header";

const projects = [
    {
        title: "AI Digital Twin Platform",
        description: "Enterprise-grade AI platform for building intelligent knowledge assistants. Monorepo with NestJS backend, Next.js frontend, Prisma, JWT auth, and real-time WebSockets.",
        tech: ["Next.js", "NestJS", "TypeScript", "Prisma", "React Query", "WebSockets"],
        gitLink: "https://github.com/Sangram10c/AI-Digital-Twin-Platform",
        liveLink: "https://github.com/Sangram10c/AI-Digital-Twin-Platform",
        bgUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
        featured: true,
    },
    {
        title: "Smart Home Solutions",
        description: "Full-stack web app showcasing 100+ home designs with advanced filtering, search, and price prediction. REST APIs with MongoDB deployed on AWS.",
        tech: ["React", "Node.js", "Express", "MongoDB", "Python", "AWS"],
        gitLink: "https://github.com/INFINITYASH3699/Opex-Home-Solution",
        liveLink: "https://opex-home-solutions.vercel.app/",
        bgUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
        featured: true,
    },
    {
        title: "Tasks Generator AI",
        description: "AI-powered app that converts feature ideas into structured user stories and engineering tasks with a drag-and-drop interface.",
        tech: ["React", "Node.js", "MongoDB", "Tailwind CSS", "OpenRouter API"],
        gitLink: "https://github.com/Sangram10c/Task-Generates-AI",
        liveLink: "https://task-generates-ai.vercel.app/",
        bgUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=85",
        featured: true,
    },
    {
        title: "Smart Bookmark",
        description: "Real-time bookmark manager with Next.js App Router, Supabase Auth, Database, and Realtime subscriptions.",
        tech: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
        gitLink: "https://github.com/Sangram10c/Smart-Bookmark",
        liveLink: "https://smart-bookmark-gules-two.vercel.app/",
        bgUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=85",
        featured: true,
    },
    {
        title: "Patient Pulse",
        description: "Healthcare patient monitoring dashboard with a modern UI. Built with React, TypeScript, Vite, shadcn/ui, and Tailwind CSS for responsive clinical workflows.",
        tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
        gitLink: "https://github.com/Sangram10c/xd-patient-pulse-fedeaefd",
        liveLink: "https://lovable.dev/projects/f449b20d-3faa-4ab4-bc09-609553c93587",
        bgUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85",
        featured: true,
    },
    {
        title: "PDF Annotation Mapper",
        description: "Upload PDFs, draw bounding boxes for field mapping, and save annotations to MongoDB. Interactive PDF preview with react-pdf and Multer file uploads.",
        tech: ["React", "Node.js", "Express", "MongoDB", "Multer"],
        gitLink: "https://github.com/Sangram10c/pdf-annotation-mapper",
        liveLink: "https://github.com/Sangram10c/pdf-annotation-mapper",
        bgUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=85",
        featured: false,
    },
    {
        title: "Book Review API",
        description: "RESTful API for managing book reviews and users with JWT authentication, search functionality, and MongoDB persistence.",
        tech: ["Node.js", "Express", "MongoDB", "JWT"],
        gitLink: "https://github.com/Sangram10c/Book-Review-API",
        liveLink: "https://github.com/Sangram10c/Book-Review-API",
        bgUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=85",
        featured: false,
    },
    {
        title: "Movie Explorer",
        description: "Discover and explore movies with search, filtering, and a responsive React interface. Deployed live on Vercel.",
        tech: ["React", "JavaScript", "REST API", "Vercel"],
        gitLink: "https://github.com/Sangram10c/-Movie-Explorer-App",
        liveLink: "https://movie-explorer-app-lime.vercel.app/",
        bgUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=85",
        featured: false,
    },
    {
        title: "Workflow Builder",
        description: "Full-stack application for building intelligent AI-powered workflows with visual pipeline design.",
        tech: ["React", "Node.js", "PostgreSQL", "FastAPI", "OpenAI API"],
        gitLink: "https://github.com/Sangram10c/workflow-builder",
        liveLink: "https://github.com/Sangram10c/workflow-builder",
        bgUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
        featured: false,
    },
    {
        title: "Crypto Price Monitor",
        description: "Real-time cryptocurrency price monitoring dashboard with live data feeds and interactive charts.",
        tech: ["TypeScript", "React", "Node.js", "WebSockets"],
        gitLink: "https://github.com/Sangram10c/real-time-cryptocurrency-price-monitoring",
        liveLink: "https://github.com/Sangram10c/real-time-cryptocurrency-price-monitoring",
        bgUrl: "https://images.unsplash.com/photo-1605792657660-596af9009e82?auto=format&fit=crop&w=1200&q=85",
        featured: false,
    },
    {
        title: "User Auth System",
        description: "Secure authentication system with JWT, role-based access control, and protected API routes.",
        tech: ["Node.js", "Express", "MongoDB", "JWT", "RBAC"],
        gitLink: "https://github.com/Sangram10c/user-authentication-system",
        liveLink: "https://github.com/Sangram10c/user-authentication-system",
        bgUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=85",
        featured: false,
    },
    {
        title: "Discord Bot",
        description: "Feature-rich Discord bot with moderation, utility commands, and real-time event handling.",
        tech: ["Node.js", "Discord.js", "MongoDB", "WebSockets"],
        gitLink: "https://github.com/Sangram10c/Discord",
        liveLink: "https://github.com/Sangram10c/Discord",
        bgUrl: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&w=1200&q=85",
        featured: false,
    },
    {
        title: "Internal Landing Page",
        description: "Modern, responsive internal landing page built with Vite and TypeScript for enterprise use.",
        tech: ["React", "Vite", "TypeScript", "Tailwind"],
        gitLink: "https://github.com/Sangram10c/Responsive-Internal-Landing-Page",
        liveLink: "https://github.com/Sangram10c/Responsive-Internal-Landing-Page",
        bgUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
        featured: false,
    },
];

const TechIcon = ({ name }: { name: string }) => {
    const iconClass = "w-3.5 h-3.5";
    if (name.includes("Next.js")) return <TbBrandNextjs className={iconClass} />;
    if (name.includes("React")) return <TbBrandReact className={iconClass} />;
    if (name.includes("Tailwind")) return <TbBrandTailwind className={iconClass} />;
    if (name.includes("TypeScript")) return <TbBrandTypescript className={iconClass} />;
    if (name.includes("Motion") || name.includes("Framer")) return <TbBrandFramerMotion className={iconClass} />;
    if (name.includes("Prisma")) return <TbBrandPrisma className={iconClass} />;
    if (name.includes("Mongo")) return <TbBrandMongodb className={iconClass} />;
    if (name.includes("Redux")) return <TbBrandRedux className={iconClass} />;
    if (name.includes("Express")) return <SiExpress className={iconClass} />;
    if (name.includes("NestJS")) return <SiNestjs className={iconClass} />;
    if (name.includes("FastAPI") || name.includes("Python")) return <SiPython className={iconClass} />;
    if (name.includes("Node")) return <TbBrandNodejs className={iconClass} />;
    if (name.includes("Recharts")) return <TbChartBar className={iconClass} />;
    if (name.includes("Axios")) return <SiAxios className={iconClass} />;
    if (name.includes("Supabase")) return <TbDatabase className={iconClass} />;
    return <TbDatabase className={iconClass} />;
};

export function Projects() {
    return (
        <section className="w-full pt-4 sm:pt-6 pb-0">
            <div className="premium-card px-4 sm:px-5 md:px-7 pt-4 sm:pt-5 md:pt-6 pb-4 overflow-hidden">
                <div className="premium-shine" />
                <SectionHeader
                    label="Portfolio"
                    title="Featured Projects"
                    description="End-to-end applications spanning AI platforms, healthcare, document tooling, marketplaces, and real-time systems."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {projects.map((project, index) => (
                        <motion.article
                            key={project.title}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.4, delay: index * 0.04 }}
                            className="group rounded-2xl pookie-inner-card dark:bg-neutral-900/40 overflow-hidden hover:shadow-xl hover:shadow-[#c562fa]/10 dark:hover:shadow-violet-900/10 hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="relative h-36 sm:h-44 w-full overflow-hidden">
                                <Image
                                    src={project.bgUrl}
                                    alt={`${project.title} banner`}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                    {project.featured && (
                                        <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-300 mb-1 block">
                                            Featured
                                        </span>
                                    )}
                                    <h3 className="text-lg font-semibold text-white drop-shadow-md leading-tight">
                                        {project.title}
                                    </h3>
                                </div>
                            </div>

                            <div className="p-3.5">
                                <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2.5 line-clamp-2 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5 mb-2.5">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md pookie-chip text-[10px] font-medium"
                                        >
                                            <TechIcon name={t} />
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between pt-2.5 border-t border-[#eadcf5] dark:border-neutral-800">
                                    <div className="flex gap-1.5">
                                        <Link
                                            href={project.liveLink}
                                            target="_blank"
                                            className="min-h-10 min-w-10 flex items-center justify-center rounded-lg pookie-chip hover:bg-[#f3e8ff] dark:hover:bg-violet-950 hover:text-[#c562fa] dark:hover:text-violet-400 transition-colors"
                                            aria-label="Live demo"
                                        >
                                            <FaGlobe className="w-4 h-4" />
                                        </Link>
                                        <Link
                                            href={project.gitLink}
                                            target="_blank"
                                            className="min-h-10 min-w-10 flex items-center justify-center rounded-lg pookie-chip hover:bg-[#f3e8ff] dark:hover:bg-violet-950 hover:text-[#c562fa] dark:hover:text-violet-400 transition-colors"
                                            aria-label="GitHub repository"
                                        >
                                            <TbBrandGithub className="w-4 h-4" />
                                        </Link>
                                    </div>
                                    <Link
                                        href={project.liveLink}
                                        target="_blank"
                                        className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-violet-600 dark:hover:text-violet-400 flex items-center gap-1 transition-colors"
                                    >
                                        View <TbExternalLink className="w-3 h-3" />
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
