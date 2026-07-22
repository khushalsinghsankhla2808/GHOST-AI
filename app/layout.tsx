import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ghost AI - Collaborative System Design Workspace",
  description: "Real-time collaborative system design workspace powered by AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        theme: dark,
        variables: {
          colorBackground: "var(--bg-surface)",
          colorPrimary: "var(--accent-primary)",
          colorForeground: "var(--text-primary)",
          colorMutedForeground: "var(--text-secondary)",
          colorInput: "var(--bg-elevated)",
          colorInputForeground: "var(--text-primary)",
          colorBorder: "var(--border-default)",
          colorDanger: "var(--state-error)",
        },
        elements: {
          card: "bg-bg-surface border border-border-default rounded-2xl shadow-xl",
          headerTitle: "text-text-primary font-semibold",
          headerSubtitle: "text-text-secondary",
          socialButtonsBlockButton: "bg-bg-elevated border-border-default text-text-primary hover:bg-bg-subtle",
          formButtonPrimary: "bg-accent-primary text-bg-base hover:bg-accent-primary/90 font-medium shadow-none",
          footerActionLink: "text-accent-primary hover:text-accent-primary/80",
        },
      }}
    >
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">{children}</body>
      </html>
    </ClerkProvider>
  );
}

