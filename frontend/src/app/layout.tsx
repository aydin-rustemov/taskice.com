// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { AuthProvider } from "@/provider/auth/AuthProvider";
import { Toaster } from 'react-hot-toast';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Taskice - Task Management App",
  description: "Manage tasks efficiently with Taskice - the ultimate productivity tool.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Taskice",
  },
  icons: {
    icon: "/logo/taskice_logo.svg",
    apple: "/logo/taskice_logo.svg",
  },
  other: {
    "X-UA-Compatible": "IE=edge",
  },
};

// export const viewport = {
//   themeColor: "#000000",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Taskice",
    url: "https://taskice.com",
    logo: "https://taskice.com/logo/taskice_logo.svg",
    sameAs: [
      "https://twitter.com/taskice",
      "https://www.linkedin.com/company/taskice",
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/logo/taskice_logo.svg" as="image" type="image/svg+xml" />

        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="icon" href="/favicon.ico" />

        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`} >
        <AuthProvider>
          {children}
          <Toaster position="top-right" />
        </AuthProvider>
      </body>
    </html>
  );
}
