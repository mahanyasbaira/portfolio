import { Section, StackLine } from '@/components/section';
import { experiences } from '@/content/experience';

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-8">
        {experiences.map((e) => (
          <li key={e.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-semibold">{e.role}</h3>
              <span className="tabular-nums text-muted">{e.dates}</span>
            </div>
            <p className="text-muted">
              {e.org}, {e.location}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4 marker:text-muted">
              {e.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <StackLine items={e.stack} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
