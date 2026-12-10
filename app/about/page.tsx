import type { Metadata } from 'next';
import { PageHeader, PageShell } from '@/components/section';
import { SkillsSection } from '@/components/sections/skills';
import { CertificationsSection } from '@/components/sections/certifications';
import { WinsSection } from '@/components/sections/wins';
import { profile } from '@/content/profile';

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Mahanyas Baira, a Computer Science student at Colorado State University: skills, AWS certifications and hackathon results.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHeader title="About">{profile.headline}</PageHeader>
      <p className="mt-4 max-w-2xl text-muted">{profile.education}</p>
      <div className="mt-16 space-y-20">
        <WinsSection />
        <SkillsSection />
        <CertificationsSection />
      </div>
    </PageShell>
  );
}
