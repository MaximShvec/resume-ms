import type { Metadata } from "next";
import localFont from "next/font/local";
import { QueryProvider } from "@/components/providers/query-provider";
import { profile } from "@/lib/resume";
import "./globals.css";

const manrope = localFont({
  src: "../fonts/manrope.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

const unbounded = localFont({
  src: "../fonts/unbounded.woff2",
  weight: "200 900",
  variable: "--font-unbounded",
  display: "swap",
});

export const metadata: Metadata = {
  title: profile.title,
  description: profile.description,
  authors: [{ name: `${profile.name[0]} ${profile.name[1]}` }],
  openGraph: {
    title: profile.title,
    description: profile.description,
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${manrope.variable} ${unbounded.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#content"
          className="absolute left-3 top-[-3rem] z-10 bg-ink px-3 py-1.5 text-paper focus:top-3"
        >
          К содержанию
        </a>
        <QueryProvider>
          <div id="content">{children}</div>
        </QueryProvider>
      </body>
    </html>
  );
}
