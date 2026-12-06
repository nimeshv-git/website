import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionPrimitives";
import { NavigationProgressBar } from "@/components/NavigationProgressBar";
import { WinterSnowfall } from "@/components/WinterSnowfall";
import { ThemeProvider } from "@/components/ThemeProvider";
import { VioletCursorCubes } from "@/components/VioletCursorCubes";
import { VoiceProviderProvider } from "@/components/concierge/VoiceProviderContext";
import { FloatingAIConcierge } from "@/components/concierge/FloatingAIConcierge";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "10xResort.Ai | Midnight Sanctuary in Misty Highlands (Demo)",
  description:
    "Discover a tranquil misty forest sanctuary in Vandanmedu, Idukki, Kerala. Demo luxury resort experience powered by 10xDS.",
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('10xresort-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-surface-base font-sans text-ink-primary antialiased selection:bg-brand-purple selection:text-[#F2EFE8]">
        <ThemeProvider>
          <VoiceProviderProvider>
            <MotionProvider>
              <VioletCursorCubes />
              <WinterSnowfall />
              <NavigationProgressBar />
              <Navbar />
              <main>{children}</main>
              <Footer />
              <FloatingAIConcierge />
            </MotionProvider>
          </VoiceProviderProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
