import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { DemoStoreProvider } from "@/lib/demo-store";
import "./globals.css";

// Figma "Font family/Heading" and "Font family/Body" are both Inter.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tyto",
  description: "Tyto home-health app: workshop prototype with demo data.",
  applicationName: "Tyto",
  appleWebApp: {
    capable: true,
    title: "Tyto",
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="bg-tyto-white font-sans text-tyto-black min-[431px]:bg-backdrop">
        <DemoStoreProvider>
          {/* The phone column. Each screen sets its own background inside it. */}
          <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-tyto-white pt-safe px-safe">{children}</div>
        </DemoStoreProvider>
      </body>
    </html>
  );
}
