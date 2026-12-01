import { Section } from '@/components/section';
import { certifications } from '@/content/certifications';

export function CertificationsSection() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="grid gap-4 sm:grid-cols-2">
        {certifications.map((c) => (
          <li key={c.id}>
            <a
              href={c.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card block p-4 transition-colors duration-150 hover:border-fg"
            >
              <span className="block font-semibold">{c.name}</span>
              <span className="block text-muted">
                {c.issuer}, {c.date}
              </span>
              <span className="link mt-2 inline-block">Verify on Credly</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
