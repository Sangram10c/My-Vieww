"use client";

import Link from 'next/link';
import ThemeToggle from './ui/theme-toggle';
import { useState } from 'react';
import { TbMenu2, TbX } from 'react-icons/tb';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className='z-50 w-full h-14 flex justify-center sticky top-0 font-stack supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]
      border-b border-[#ebe0f5]/80 dark:border-white/[0.06]
      bg-[#fdfcff]/80 dark:bg-black/85 backdrop-blur-2xl
      shadow-[0_1px_0_0_rgba(255,255,255,0.5)_inset] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset]'>

      <div className='absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#c562fa]/30 to-transparent dark:via-violet-500/25 pointer-events-none' />

      <div className='w-full max-w-6xl px-3 sm:px-4 md:px-8 lg:px-12 flex justify-between items-center relative'>

        <Link href="#" className="text-sm font-bold tracking-tight text-neutral-800 dark:text-neutral-100 hover:text-[#c562fa] dark:hover:text-violet-400 transition-colors py-2">
          SC<span className="text-[#c562fa] dark:text-violet-400">.</span>
        </Link>

        <div className='hidden lg:flex gap-1 items-center'>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className='px-3 py-1.5 text-[11px] uppercase tracking-[0.15em] text-neutral-500 dark:text-neutral-400 hover:text-[#c562fa] dark:hover:text-violet-300 transition-colors rounded-lg hover:bg-[#f3e8ff]/80 dark:hover:bg-white/[0.06]'
            >
              {link.name}
            </Link>
          ))}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='min-h-11 min-w-11 flex items-center justify-center hover:bg-[#f3e8ff] dark:hover:bg-neutral-800 rounded-lg transition-colors'
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <TbX className="w-5 h-5" /> : <TbMenu2 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className='absolute top-14 left-0 w-full bg-[#fdfcff]/98 dark:bg-black/95 backdrop-blur-xl border-b border-[#ebe0f5] dark:border-white/[0.06] lg:hidden flex flex-col py-2 shadow-xl max-h-[calc(100dvh-3.5rem)] overflow-y-auto'
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className='min-h-12 flex items-center py-3 px-5 text-sm uppercase tracking-wider text-neutral-600 dark:text-neutral-300 hover:bg-[#f3e8ff] dark:hover:bg-violet-950/30 hover:text-[#c562fa] dark:hover:text-violet-400 transition-colors active:bg-[#f3e8ff] dark:active:bg-violet-950/40'
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
