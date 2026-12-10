import type { Metadata } from 'next';
import { WinsSection } from '@/components/sections/wins';
import { SkillsSection } from '@/components/sections/skills';
import { CertificationsSection } from '@/components/sections/certifications';
import { profile } from '@/content/profile';

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Mahanyas Baira, a Computer Science student at Colorado State University: hackathon results, skills and AWS certifications.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <h1 className="sr-only">About {profile.name}</h1>
      <WinsSection />
      <SkillsSection />
      <CertificationsSection />
    </div>
  );
}
