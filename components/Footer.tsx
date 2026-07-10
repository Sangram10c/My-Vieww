export function Footer() {
    return (
        <footer className="mt-10 sm:mt-14 pt-8 pb-10 relative overflow-hidden">
            <div className="premium-divider mb-8" />
            <p className="text-center px-4 text-neutral-500 dark:text-neutral-400 text-sm w-full relative z-10 max-w-lg mx-auto leading-relaxed">
                <span className="dark:hidden italic">
                    &ldquo;Do the hard things — that&apos;s where the value is.&rdquo;
                </span>
                <span className="hidden dark:inline italic">
                    &ldquo;It&apos;s not who I am underneath, but what I do that defines me.&rdquo;
                </span>
                <span className="block mt-2 text-[11px] uppercase tracking-[0.2em] text-[#c562fa]/70 dark:text-violet-400/70 not-italic font-medium">
                    <span className="dark:hidden">— Sangram</span>
                    <span className="hidden dark:inline">— Batman</span>
                </span>
            </p>
        </footer>
    );
}
