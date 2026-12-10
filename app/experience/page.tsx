import type { Metadata } from 'next';
import { PageHeader, PageShell } from '@/components/section';
import { ExperienceList } from '@/components/sections/experience';

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Mahanyas Baira’s work at Colorado State University: infrastructure for a Linux GPU cluster, cybersecurity automation, and machine learning research.',
  alternates: { canonical: '/experience' },
};

export default function ExperiencePage() {
  return (
    <PageShell>
      <PageHeader title="Experience">Three jobs at Colorado State University, newest first.</PageHeader>
      <ExperienceList />
    </PageShell>
  );
}
