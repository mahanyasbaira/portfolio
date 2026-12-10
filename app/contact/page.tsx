import type { Metadata } from 'next';
import { PageHeader, PageShell } from '@/components/section';
import { ContactPanel } from '@/components/sections/contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Mahanyas Baira about Summer 2027 software engineering internships.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader title="Contact">The form sends straight to my email. You can also find me on LinkedIn.</PageHeader>
      <ContactPanel />
    </PageShell>
  );
}
