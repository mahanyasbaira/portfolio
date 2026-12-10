import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { Nav } from '@/components/nav';
import { Footer } from '@/components/footer';
import { profile } from '@/content/profile';

const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const title = `${profile.name} - ${profile.tagline}`;
const description =
  'Mahanyas Baira, CS student at Colorado State University. Infrastructure and security internships at CSU, NeuroSync, and 1st place at Hack4Health 2026.';

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s - ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: profile.links.github }],
  creator: profile.name,
  openGraph: { title, description, url: profile.siteUrl, siteName: profile.name, locale: 'en_US', type: 'website' },
  twitter: { card: 'summary', title, description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${mono.variable} font-mono`}>
        <ThemeProvider>
          <Nav />
          <main id="top">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
