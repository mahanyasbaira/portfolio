import Image from 'next/image';
import { BrowserCard } from '@/components/browser-card';
import { Section } from '@/components/section';
import { wins } from '@/content/wins';

const colors = ['green', 'cyan', 'purple'] as const;

export function WinsSection() {
  return (
    <Section id="wins" eyebrow="Hackathons and" title="Wins" className="bg-bg-alt">
      <div className="grid gap-6 md:grid-cols-3">
        {wins.map((w, i) => (
          <BrowserCard key={w.id} id={w.id} color={colors[i % colors.length]} url={`wins/${w.id}`}>
            <div className="relative aspect-[4/3]">
              <Image src={w.image.src} alt={w.image.alt} fill sizes="(max-width: 768px) 100vw, 320px" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-4 md:p-6">
              <h3 className="text-lg font-bold">
                <span className="text-green">{w.place}</span>, {w.event}
              </h3>
              <p className="text-sm tabular-nums text-muted">{w.date}</p>
              <p className="mt-2">{w.description}</p>
              {w.link ? (
                <div className="mt-auto pt-4">
                  <a href={w.link.href} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                    {w.link.label}
                  </a>
                </div>
              ) : null}
            </div>
          </BrowserCard>
        ))}
      </div>
    </Section>
  );
}
