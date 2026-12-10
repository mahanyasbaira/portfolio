import type { Metadata } from 'next';
import { Geist, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { Nav } from '@/components/nav';
import { Footer } from '@/components/footer';
import { SmoothScroll } from '@/components/smooth-scroll';
import { profile } from '@/content/profile';

const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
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
      image: [`${profile.siteUrl}/images/mahanyas-cutout.webp`, `${profile.siteUrl}/opengraph-image`],
      jobTitle: 'Computer Science Student',
      description,
      address: { '@type': 'PostalAddress', addressLocality: 'Fort Collins', addressRegion: 'CO', addressCountry: 'US' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Colorado State University', url: 'https://www.colostate.edu' },
      affiliation: { '@type': 'CollegeOrUniversity', name: 'Colorado State University' },
      sameAs: [
        profile.links.linkedin,
        profile.links.github,
        'https://www.youtube.com/channel/UCc6sgdzd1ygVb5n0-KbrPhA',
        'https://pennylane.ai/profile/Mahanyas',
      ],
      knowsAbout: ['Python', 'Java', 'TypeScript', 'Linux', 'AWS', 'Machine Learning', 'PyTorch', 'Next.js', 'Ansible', 'Cybersecurity'],
      award: ['1st place, Hack4Health 2026', '2nd place, CSU Spring 2026 Hackathon', '1st place, CSU VR Challenge 2025'],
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
      name: profile.name,
      about: { '@id': `${profile.siteUrl}/#person` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s - ${profile.name}` },
  description,
  applicationName: profile.name,
  keywords: ['Mahanyas Baira', 'Mahanyas', 'Baira', 'Colorado State University', 'CSU computer science', 'software engineering intern', 'portfolio'],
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
      <body className={`${sans.variable} ${mono.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <ThemeProvider>
          <SmoothScroll>
            <Nav />
            <main id="top">{children}</main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
