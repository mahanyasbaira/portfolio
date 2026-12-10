import { Section } from '@/components/section';
import { certifications } from '@/content/certifications';

export function CertificationsSection() {
  return (
    <Section id="certifications" eyebrow="Verified" title="Certifications" className="bg-bg-alt">
      <ul className="grid gap-6 md:grid-cols-2">
        {certifications.map((c) => (
          <li key={c.id}>
            <a
              href={c.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card block border-t-4 border-t-amber p-6 transition-colors duration-150 hover:border-fg"
            >
              <span className="block text-lg font-bold">{c.name}</span>
              <span className="block text-muted">
                {c.issuer}, {c.date}
              </span>
              <span className="link mt-3 inline-block font-semibold">Verify on Credly</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
