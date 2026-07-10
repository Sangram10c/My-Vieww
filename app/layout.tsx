import type { Metadata } from "next";
import { Geist, Geist_Mono, Stack_Sans_Notch } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import BackgroundBats from "@/components/BackgroundBats";
import BackgroundIconsLight from "@/components/BackgroundIconsLight";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const stackSansNotch = Stack_Sans_Notch({
  variable: "--font-stack-sans-notch",
  subsets: ["latin"]
})
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sangram Chougule | Software Developer",
  description: "Portfolio of Sangram Chougule — Software Developer specializing in Next.js, NestJS, React Native, and scalable marketplace applications. Based in Pune, India.",
  icons: {
    icon: '/favIcon1.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* <ReactLenis root> */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${stackSansNotch.variable} antialiased min-h-screen overflow-x-clip scrollbar-hide relative
          bg-[#fdfcff] dark:bg-black
          bg-[radial-gradient(ellipse_90%_60%_at_50%_-15%,rgba(197,98,250,0.16),transparent)]
          dark:bg-none
        `}
      >
        <ThemeProvider attribute="class" enableSystem defaultTheme="system">

          {/* Ambient mesh */}
          <div className="pointer-events-none fixed inset-0 z-0 dark:opacity-40 opacity-60" aria-hidden>
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#c562fa]/8 blur-[120px] dark:bg-violet-600/5" />
            <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full bg-purple-400/6 blur-[100px] dark:bg-violet-600/4" />
          </div>

          {/* Subtle grid */}
          <div
            className="pointer-events-none fixed inset-0 z-0 opacity-[0.35] dark:opacity-[0.06]"
            style={{
              backgroundImage: `linear-gradient(rgba(197,98,250,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(197,98,250,0.06) 1px, transparent 1px)`,
              backgroundSize: "64px 64px",
            }}
            aria-hidden
          />

          <BackgroundBats />
          <BackgroundIconsLight />
          <Navbar />
          <div className="relative z-[1]">{children}</div>
          {/* Gradient shade for light mode */}
          <div className=" z-50  absolute bottom-0 left-0 w-full h-8  bg-gradient-to-t from-[#fdfcff] via-[#fdfcff]/50 to-transparent blur-lg pointer-events-none dark:hidden sticky" />

          {/* Gradient shade for dark mode */}
          <div className=" z-50 hidden dark:block absolute bottom-0 left-0 w-full h-5 bg-gradient-to-t from-black via-black/50 to-transparent blur-lg pointer-events-none sticky" />

        </ThemeProvider>
      </body>
      {/* </ReactLenis> */}
    </html>
  );
}
