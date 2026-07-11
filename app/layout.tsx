import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/layout/theme-provider";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ashish-kumar.dev"),
  title: {
    default: "Ashish Kumar | Software Engineer and AI/ML Enthusiast",
    template: "%s | Ashish Kumar"
  },
  description:
    "Portfolio, resume, projects, technical blogs, notes, and learning journal for Ashish Kumar, Senior Application Engineer at Oracle India.",
  openGraph: {
    title: "Ashish Kumar | Developer Portfolio",
    description: "Software Engineer | AI & ML Enthusiast | Building Intelligent and Scalable Systems",
    url: "https://ashish-kumar.dev",
    siteName: "Ashish Kumar",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
