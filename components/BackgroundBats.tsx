"use client";

import { motion } from "motion/react";
import Image from "next/image";

type BatConfig = {
    id: string;
    src: "/bat1.svg" | "/bat2.svg";
    className: string;
    width: number;
    height: number;
    imgClass: string;
    initial: { x?: number; y?: number; opacity: number };
    animate: Record<string, number | string | number[] | string[]>;
    transition: {
        duration: number;
        repeat: number;
        ease: "linear" | "easeInOut" | "easeOut" | "easeIn";
        delay: number;
    };
};

const bats: BatConfig[] = [
    {
        id: "bat-1",
        src: "/bat1.svg",
        className: "absolute left-[5%] top-[18%]",
        width: 80,
        height: 80,
        imgClass: "opacity-25 md:opacity-50 dark:invert w-8 h-auto sm:w-10 lg:w-20",
        initial: { x: -100, y: 100, opacity: 0 },
        animate: { x: [0, 50, 0], y: [0, -30, 0], opacity: [0, 1, 1, 0] },
        transition: { duration: 15, repeat: Infinity, ease: "linear", delay: 0 },
    },
    {
        id: "bat-2",
        src: "/bat2.svg",
        className: "absolute right-[4%] top-[38%]",
        width: 100,
        height: 100,
        imgClass: "opacity-25 md:opacity-50 dark:invert w-9 h-auto sm:w-12 lg:w-24",
        initial: { x: 100, y: 300, opacity: 0 },
        animate: { x: [0, -60, 0], y: [0, -50, 0], opacity: [0, 1, 1, 0] },
        transition: { duration: 18, repeat: Infinity, ease: "linear", delay: 5 },
    },
    {
        id: "bat-3",
        src: "/bat2.svg",
        className: "absolute left-[2%] top-[8%]",
        width: 60,
        height: 60,
        imgClass: "opacity-20 md:opacity-40 dark:invert w-6 h-auto sm:w-8 lg:w-16",
        initial: { x: -200, y: -100, opacity: 0 },
        animate: { x: ["8vw", "14vw"], y: ["8vh", "14vh"], opacity: [0, 0.5, 0] },
        transition: { duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 },
    },
    {
        id: "bat-4",
        src: "/bat1.svg",
        className: "absolute left-[1%] bottom-[12%]",
        width: 70,
        height: 70,
        imgClass: "opacity-20 md:opacity-45 dark:invert w-7 h-auto sm:w-8 lg:w-16",
        initial: { x: -100, y: 500, opacity: 0 },
        animate: { x: [0, 120, 260], y: [0, -80, -220], opacity: [0, 0.45, 0] },
        transition: { duration: 20, repeat: Infinity, ease: "easeOut", delay: 8 },
    },
    {
        id: "bat-5",
        src: "/bat2.svg",
        className: "absolute right-[8%] top-[12%]",
        width: 50,
        height: 50,
        imgClass: "opacity-20 md:opacity-40 dark:invert w-5 h-auto sm:w-6 lg:w-12",
        initial: { x: 100, y: -50, opacity: 0 },
        animate: { x: [0, -30, 0, 30, 0], y: [0, 20, 40, 20, 0], opacity: [0, 0.55, 0.55, 0.55, 0] },
        transition: { duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 },
    },
    {
        id: "bat-6",
        src: "/bat1.svg",
        className: "absolute right-[3%] bottom-[6%]",
        width: 90,
        height: 90,
        imgClass: "opacity-20 md:opacity-45 dark:invert w-8 h-auto sm:w-10 lg:w-24",
        initial: { x: 50, y: 100, opacity: 0 },
        animate: { x: [0, -40, -80], y: [0, -180, -360], opacity: [0, 0.45, 0] },
        transition: { duration: 22, repeat: Infinity, ease: "easeIn", delay: 12 },
    },
    {
        id: "bat-7",
        src: "/bat1.svg",
        className: "absolute left-[35%] top-[55%]",
        width: 55,
        height: 55,
        imgClass: "opacity-15 md:opacity-35 dark:invert w-5 h-auto sm:w-7 lg:w-14",
        initial: { x: 0, y: 0, opacity: 0 },
        animate: { x: [0, 40, -20, 0], y: [0, -60, -30, 0], opacity: [0, 0.4, 0.4, 0] },
        transition: { duration: 16, repeat: Infinity, ease: "easeInOut", delay: 6 },
    },
    {
        id: "bat-8",
        src: "/bat2.svg",
        className: "absolute right-[28%] top-[62%]",
        width: 65,
        height: 65,
        imgClass: "opacity-15 md:opacity-35 dark:invert w-6 h-auto sm:w-8 lg:w-16",
        initial: { x: 0, y: 0, opacity: 0 },
        animate: { x: [0, -50, 20, 0], y: [0, -40, -90, 0], opacity: [0, 0.35, 0.35, 0] },
        transition: { duration: 19, repeat: Infinity, ease: "easeInOut", delay: 9 },
    },
    {
        id: "bat-9",
        src: "/bat1.svg",
        className: "absolute left-[55%] top-[28%]",
        width: 45,
        height: 45,
        imgClass: "opacity-15 md:opacity-30 dark:invert w-4 h-auto sm:w-5 lg:w-10",
        initial: { x: 0, y: 0, opacity: 0 },
        animate: { x: [0, 25, -15, 0], y: [0, 15, -25, 0], opacity: [0, 0.3, 0.3, 0] },
        transition: { duration: 14, repeat: Infinity, ease: "easeInOut", delay: 4 },
    },
    {
        id: "bat-10",
        src: "/bat2.svg",
        className: "absolute left-[12%] top-[72%]",
        width: 75,
        height: 75,
        imgClass: "opacity-15 md:opacity-35 dark:invert w-7 h-auto sm:w-9 lg:w-18",
        initial: { x: -50, y: 0, opacity: 0 },
        animate: { x: [0, 80, 160], y: [0, -50, -120], opacity: [0, 0.4, 0] },
        transition: { duration: 21, repeat: Infinity, ease: "easeOut", delay: 14 },
    },
];

const BackgroundBats = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-10 hidden dark:block overflow-hidden">
            {bats.map((bat) => (
                <motion.div
                    key={bat.id}
                    initial={bat.initial}
                    animate={bat.animate}
                    transition={bat.transition}
                    className={bat.className}
                >
                    <Image
                        src={bat.src}
                        alt=""
                        aria-hidden
                        width={bat.width}
                        height={bat.height}
                        className={bat.imgClass}
                    />
                </motion.div>
            ))}
        </div>
    );
};

export default BackgroundBats;
