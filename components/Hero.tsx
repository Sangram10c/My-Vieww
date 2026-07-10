"use client";

import Image from "next/image";
import { techStack } from "@/utils/techStack";
import { IoDocumentTextOutline } from "react-icons/io5";
import Link from "next/link";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import { SocialLinks } from "./SocialLinks";
import Skills from "./Skills";
import { motion } from "motion/react";
import { SITE } from "@/lib/constants";
import { MapPin } from "lucide-react";
import { TbBriefcase, TbBrandGithub, TbFolder, TbClock } from "react-icons/tb";

const stats = [
  { value: "1.5", label: "Years Exp", icon: TbClock, pookie: "pookie-stat-violet", text: "text-[#c562fa]" },
  { value: "35+", label: "Repositories", icon: TbBrandGithub, pookie: "pookie-stat-lilac", text: "text-violet-500" },
  { value: "13+", label: "Projects", icon: TbFolder, pookie: "pookie-stat-pink", text: "text-fuchsia-500" },
  { value: "3", label: "Companies", icon: TbBriefcase, pookie: "pookie-stat-rose", text: "text-pink-500" },
];

const specialties = [
  "Marketplace platforms",
  "Real-time systems",
  "Applied GenAI",
  "End-to-end delivery",
];

const Hero = () => {
  return (
    <div className="w-full relative pt-2 sm:pt-4 pb-6 md:min-h-screen md:pb-0">
      <div className="space-y-6 sm:space-y-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid grid-cols-[8.5rem_1fr] sm:grid-cols-[10rem_1fr] md:grid-cols-[11rem_1fr] gap-4 sm:gap-6 items-stretch"
        >
          <div className="relative group min-h-0">
            <div className="absolute -inset-1.5 sm:-inset-2 rounded-2xl bg-gradient-to-br from-[#c562fa]/40 via-purple-400/25 to-pink-300/15 blur-xl opacity-60 group-hover:opacity-90 transition-opacity dark:from-violet-500/35 dark:via-purple-600/20" />
            <div className="absolute inset-0 overflow-hidden rounded-2xl border-2 border-white/60 dark:border-neutral-700/80 shadow-2xl shadow-black/40">
              <div className="absolute inset-0 ring-1 ring-inset ring-white/20 dark:ring-white/10 pointer-events-none z-10 rounded-2xl" />
              <Image
                src="/Me.png"
                alt="Sangram Chougule"
                fill
                sizes="(max-width: 640px) 136px, 176px"
                className="object-cover object-top dark:hidden"
              />
              <Image
                src="/batman1.png"
                alt="Sangram Chougule"
                fill
                sizes="(max-width: 640px) 136px, 176px"
                className="object-cover object-[center_12%] scale-105 hidden dark:block"
              />
            </div>
          </div>

          <div className="flex-1 min-w-0 flex flex-col justify-between gap-2 py-0.5 pl-2 sm:pl-3">
            <div className="space-y-1.5 sm:space-y-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider
                bg-emerald-500/10 text-emerald-600 dark:text-emerald-400
                border border-emerald-500/25 shadow-[0_0_12px_-2px_rgba(16,185,129,0.4)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Open to work
              </span>
              <span className="block font-medium text-[11px] sm:text-xs text-neutral-400 dark:text-neutral-500">
                <span className="dark:hidden">(__Pookie mode)</span>
                <span className="hidden dark:inline">(__Batman mode)</span>
              </span>
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-neutral-500 dark:text-neutral-400 pookie-meta px-2 py-0.5 rounded-lg w-fit">
                <MapPin className="w-3 h-3 text-[#c562fa]" />
                {SITE.location}
              </div>
            </div>

            <div className="space-y-0.5 sm:space-y-1">
              <h1 className="text-[1.35rem] sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-800 dark:text-white leading-[1.15]">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-[#c562fa] via-purple-500 to-[#c562fa] dark:from-violet-400 dark:via-purple-300 dark:to-violet-400 bg-clip-text text-transparent">
                  Sangram
                </span>
              </h1>

              <h2 className="text-sm sm:text-2xl md:text-4xl font-medium text-neutral-600 dark:text-neutral-300 leading-snug">
                Software Developer
              </h2>

              <p className="text-neutral-400 text-[11px] sm:text-sm italic dark:hidden leading-snug">— clean code by day</p>
              <p className="text-neutral-500 text-[11px] sm:text-sm italic hidden dark:inline leading-snug">— saving Gotham by night</p>
            </div>
          </div>
        </motion.div>

        {/* Stats bento */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="mt-6 sm:mt-10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.06 }}
                className={`group premium-stat ${stat.pookie} p-2 sm:p-4`}
              >
                <div className="premium-shine" />
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/20 to-transparent rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity dark:from-white/5 hidden sm:block" />

                {/* Mobile: icon + value + label in one row */}
                <div className="relative flex flex-row sm:flex-col items-center sm:items-start gap-2 sm:gap-0">
                  <div className={`shrink-0 p-1.5 sm:p-2 sm:mb-3 rounded-lg sm:rounded-xl bg-white/80 dark:bg-neutral-900/60 border border-[#eadcf5] dark:border-neutral-700/50 ${stat.text}`}>
                    <stat.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <p className="shrink-0 text-base sm:text-2xl md:text-3xl font-bold tracking-tight text-[#c562fa] dark:bg-gradient-to-r dark:from-white dark:to-neutral-300 dark:bg-clip-text dark:text-transparent">
                    {stat.value}
                  </p>
                  <p className="min-w-0 flex-1 sm:flex-none text-[9px] sm:text-[11px] uppercase tracking-wide sm:tracking-wider text-neutral-500 dark:text-neutral-400 sm:mt-1 font-medium leading-tight truncate sm:whitespace-normal">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Intro card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative overflow-hidden pookie-intro-card w-full"
        >
          <div className="premium-shine" />
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#c562fa]/12 rounded-full blur-3xl pointer-events-none dark:bg-violet-600/10" />
          <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-purple-400/8 rounded-full blur-3xl pointer-events-none" />

          <div className="relative p-4 sm:p-5 md:p-7 space-y-5 sm:space-y-6">
            <div className="flex items-center gap-2">
              <span className="premium-label">What I build</span>
            </div>

            <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-sm md:text-base -mt-2">
              Scalable web &amp; mobile applications powered by modern stacks —
            </p>

            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => {
                const Icon = tech.icon;
                return (
                  <a
                    key={tech.name}
                    href={tech.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/tech inline-flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer
                      pookie-chip text-neutral-700 dark:text-neutral-300 text-xs md:text-sm font-medium
                      hover:border-[#c562fa]/40 dark:hover:border-violet-500/40 hover:bg-[#f3e8ff]/60 dark:hover:bg-violet-950/30
                      hover:text-[#a855f7] dark:hover:text-violet-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#c562fa]/10
                      transition-all duration-200"
                  >
                    <Icon className="h-4 w-4 opacity-70 group-hover/tech:opacity-100 transition-opacity" />
                    {tech.name}
                  </a>
                );
              })}
              <span className="inline-flex items-center px-3 py-2 text-xs text-neutral-400 dark:text-neutral-500">
                + more
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {specialties.map((item) => (
                <span
                  key={item}
                  className="text-[11px] font-medium px-3 py-1.5 rounded-full pookie-chip"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="h-px premium-divider" />

            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full">
                <Link
                  href={SITE.resume}
                  target="_blank"
                  className="premium-btn-primary w-full sm:w-auto"
                >
                  Resume / CV
                  <IoDocumentTextOutline className="h-4 w-4" />
                </Link>

                <Link
                  href="#contact"
                  className="premium-btn-ghost w-full sm:w-auto"
                >
                  Get in touch
                  <MdOutlinePhoneInTalk className="h-4 w-4" />
                </Link>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-1 px-3 py-2.5 rounded-xl premium-inner w-full sm:w-fit">
                <SocialLinks />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <Skills />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
