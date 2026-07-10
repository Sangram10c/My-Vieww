"use client"

import { useState } from "react"
import Link from 'next/link';
import { TbBrandGithub, TbBrandInstagram, TbBrandLinkedin, TbMail, TbCheck } from "react-icons/tb";
import { SITE } from "@/lib/constants";

export const SocialLinks = () => {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = (e: React.MouseEvent) => {
        e.preventDefault();
        navigator.clipboard.writeText(SITE.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const socialLinks = [
        { Icon: TbBrandInstagram, color: "hover:text-[#E1306C] hover:bg-pink-500/10", href: SITE.instagram },
        { Icon: TbMail, color: "hover:text-[#EA4335] hover:bg-red-500/10", href: `mailto:${SITE.email}`, isEmail: true },
        { Icon: TbBrandGithub, color: "hover:text-neutral-800 dark:hover:text-white hover:bg-neutral-500/10", href: SITE.github },
        { Icon: TbBrandLinkedin, color: "hover:text-[#0077B5] hover:bg-blue-500/10", href: SITE.linkedin },
    ];

    return (
        <div className="flex gap-1 justify-center sm:justify-start">
            {socialLinks.map((social, index) => (
                <Link
                    key={index}
                    href={social.href}
                    target="_blank"
                    onClick={social.isEmail ? handleCopyEmail : undefined}
                    className={`min-h-11 min-w-11 flex items-center justify-center rounded-lg text-neutral-400 transition-all duration-200 ${social.color} relative group`}
                >
                    {social.isEmail && copied ? (
                        <TbCheck className="h-4 w-4 text-emerald-500" />
                    ) : (
                        <social.Icon className="h-4 w-4" />
                    )}

                    {social.isEmail && (
                        <span className={`absolute -top-9 left-1/2 -translate-x-1/2 bg-neutral-800 text-white text-[10px] px-2 py-1 rounded-md transition-opacity pointer-events-none whitespace-nowrap z-10 ${copied ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                            {copied ? "Copied!" : "Copy Email"}
                        </span>
                    )}
                </Link>
            ))}
        </div>
    )
}
