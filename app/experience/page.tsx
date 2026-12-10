import type { Metadata } from 'next';
import { ExperienceSection } from '@/components/sections/experience';

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Mahanyas Baira’s work at Colorado State University: infrastructure for a Linux GPU cluster, cybersecurity automation, and machine learning research.',
  alternates: { canonical: '/experience' },
};

export default function ExperiencePage() {
  return (
    <div className="pt-16">
      <ExperienceSection as="h1" />
    </div>
  );
}
