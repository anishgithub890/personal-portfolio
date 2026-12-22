import type { Metadata, Viewport } from 'next';
import { Great_Vibes, JetBrains_Mono, Schibsted_Grotesk } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import AppShell from '@/components/AppShell';
import { getAboutContent, getHeroContent } from '@/lib/portfolio-content';
import { SITE_URL } from '@/lib/site';
import { THEME_SCRIPT } from '@/lib/theme';

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });
const signature = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--font-great-vibes', display: 'swap', preload: false });

const hero = getHeroContent();
const title = `${hero.name} | ${hero.title}`;
const description = getAboutContent().personalInfo.whoIAm;

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eeece4' },
    { media: '(prefers-color-scheme: dark)', color: '#1c1e1a' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: hero.name, url: SITE_URL }],
  openGraph: {
    type: 'website',
    title,
    description,
    siteName: `${hero.name} Portfolio`,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${sans.variable} ${mono.variable} ${signature.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="font-sans">
        <Providers>
          <div className="page-shell">
            <AppShell>{children}</AppShell>
          </div>
        </Providers>
      </body>
    </html>
  );
}
