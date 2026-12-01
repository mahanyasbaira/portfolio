import { Section } from '@/components/section';
import { skillGroups } from '@/content/skills';

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[144px_1fr]">
        {skillGroups.map((g) => (
          <div key={g.id} className="contents">
            <dt className="font-semibold">{g.label}</dt>
            <dd className="mb-2 text-muted sm:mb-0">{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
