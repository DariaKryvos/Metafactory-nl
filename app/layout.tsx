import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ThemeScript } from "@/components/theme-toggle";
import { getSettings } from "@/sanity/lib/data";

// Site font: clean modern sans with light weights for the big thin headings.
const siteFont = Inter({
  variable: "--font-site",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Site-wide defaults from Sanity (Global Settings): the default title and
// description (SEO tab), and the "| <site name>" ending that pages without
// their own SEO title get (e.g. a case: "Keysight: … | MetaFactory").
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const siteName = settings?.siteName;
  const defaultTitle = settings?.seo?.title ?? siteName;

  return {
    title: defaultTitle
      ? { default: defaultTitle, template: siteName ? `%s | ${siteName}` : "%s" }
      : undefined,
    description: settings?.seo?.description ?? undefined,
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: THEME_SCRIPT may add class="dark" before React loads
    <html
      lang="nl"
      className={`${siteFont.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
