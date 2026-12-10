import { Pills, Section } from '@/components/section';
import { skillGroups } from '@/content/skills';

export function SkillsSection() {
  return (
    <Section id="skills" eyebrow="Tools I use" title="Skills">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.id} className="card p-5">
            <h3 className="mb-3 font-bold text-cyan">{g.label}</h3>
            <Pills items={g.items} />
          </div>
        ))}
      </div>
    </Section>
  );
}
