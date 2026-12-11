import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { Nav } from '@/components/nav';
import { Footer } from '@/components/footer';
import { SmoothScroll } from '@/components/smooth-scroll';
import { CommandMenu } from '@/components/command-menu';
import { Backdrop } from '@/components/backdrop';
import { BackButton } from '@/components/back-button';
import { ScrollMotion } from '@/components/scroll-motion';
import { profile } from '@/content/profile';

const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const title = `${profile.name} | Software Engineer and CS Student at Colorado State University`;
const description =
  'Mahanyas Baira is a Computer Science student at Colorado State University in Fort Collins, CO. Infrastructure and cybersecurity software internships at CSU, ML research, NeuroSync, and 1st place at Hack4Health 2026.';

// Structured data so search engines and AI assistants can tie the name to this site and profiles.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${profile.siteUrl}/#person`,
      name: profile.name,
      alternateName: 'Mahanyas',
      givenName: 'Mahanyas',
      familyName: 'Baira',
      url: profile.siteUrl,
      image: [
        `${profile.siteUrl}/images/mahanyas-headshot.png`,
        `${profile.siteUrl}/images/mahanyas-cutout.webp`,
        `${profile.siteUrl}/opengraph-image`,
      ],
      jobTitle: 'Computer Science Student',
      description,
      address: { '@type': 'PostalAddress', addressLocality: 'Fort Collins', addressRegion: 'CO', addressCountry: 'US' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Colorado State University', url: 'https://www.colostate.edu' },
      affiliation: { '@type': 'CollegeOrUniversity', name: 'Colorado State University' },
      sameAs: [
        profile.links.linkedin,
        profile.links.github,
        profile.links.devpost,
      ],
      knowsAbout: ['Python', 'Java', 'TypeScript', 'Linux', 'AWS', 'Machine Learning', 'PyTorch', 'Next.js', 'Ansible', 'Cybersecurity'],
      award: ['1st place, Hack4Health 2026', '2nd place, NASA USDA AWS Hackathon', '1st place, Systems Engineering Innovative Competition on Virtual Reality'],
      subjectOf: [
        { '@type': 'NewsArticle', headline: 'CSU System IT dept. staff, interns guard against student scams', url: 'https://collegian.com/articles/featured/2025/09/category-news-csu-system-it-dept-staff-interns-guard-against-student-scams/' },
        { '@type': 'NewsArticle', headline: 'Hackathon connects CSU students with industry leaders through real-world challenges', url: 'https://source.colostate.edu/hackathon-connects-csu-students-with-industry-leaders-through-real-world-challenges/' },
        { '@type': 'Article', headline: '2025 VR Challenge', url: 'https://www.engr.colostate.edu/se/2025-vr-challenge/' },
      ],
      hasCredential: ['AWS Certified Cloud Practitioner', 'AWS Certified AI Practitioner'],
    },
    {
      '@type': 'WebSite',
      '@id': `${profile.siteUrl}/#website`,
      url: profile.siteUrl,
      // Google reads name and alternateName here to pick the site name shown above the result.
      name: profile.name,
      alternateName: ['Mahanyas', 'mahanyas.dev'],
      inLanguage: 'en-US',
      publisher: { '@id': `${profile.siteUrl}/#person` },
      about: { '@id': `${profile.siteUrl}/#person` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s - ${profile.name}` },
  description,
  applicationName: profile.name,
  keywords: [
    'Mahanyas',
    'Mahanyas Baira',
    'Baira',
    'Mahanyas CSU',
    'Mahanyas Colorado State University',
    'Mahanyas software engineer',
    'Mahanyas portfolio',
    'Colorado State University',
    'CSU computer science',
    'software engineering intern',
  ],
  alternates: { canonical: '/', types: { 'text/plain': [{ url: '/llms.txt', title: 'llms.txt' }] } },
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  openGraph: { title, description, url: profile.siteUrl, siteName: profile.name, locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
  verification: { google: 'bsa38edNb-WMmJ-GTLi6nsxZJAFGG6G9wbuNKgOhbpA' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${mono.variable} font-mono`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <ThemeProvider>
          <SmoothScroll>
            <Backdrop />
            <Nav />
            <main id="top">
              <BackButton />
              {children}
            </main>
            <Footer />
            <ScrollMotion />
            <CommandMenu />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
