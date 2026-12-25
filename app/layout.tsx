import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import StudioMotion from "@/components/StudioMotion";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sangram Chougule | Software Developer",
  description:
    "Portfolio of Sangram Chougule — Software Developer specializing in Next.js, NestJS, React Native, and scalable marketplace applications. Based in Pune, India.",
  icons: {
    icon: "/favIcon1.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} ${space.variable} antialiased`}>
        {/* Cover the first paint while the client loads. Fail open if hydration stalls. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              if (location.hash || window.scrollY || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
              try { if (sessionStorage.getItem("ivar.entered")) return; } catch {}
              const root = document.documentElement;
              root.setAttribute("data-entering", "");
              setTimeout(() => {
                if (root.dataset.entering === "") root.removeAttribute("data-entering");
              }, 3000);
            })();`,
          }}
        />
        <ThemeProvider attribute="class" enableSystem defaultTheme="dark">
          <StudioMotion />
          <Navbar />
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
