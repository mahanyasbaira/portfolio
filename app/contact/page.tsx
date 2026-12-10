import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Mahanyas Baira about Summer 2027 software engineering internships.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactSection as="h1" />
    </div>
  );
}
