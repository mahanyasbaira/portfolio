import { certifications } from '@/content/certifications';

export function CertificationsSection() {
  return (
    <section aria-labelledby="certs-heading">
      <h2 id="certs-heading" className="text-2xl font-semibold">
        Certifications
      </h2>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {certifications.map((c) => (
          <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
            <div>
              <p className="font-medium">{c.name}</p>
              <p className="label">
                {c.issuer}, {c.date}
              </p>
            </div>
            <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="link text-sm">
              Verify on Credly
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
