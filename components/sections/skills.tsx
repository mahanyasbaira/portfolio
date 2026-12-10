import { SkillsPlayground } from '@/components/skills-playground';
import { skillGroups } from '@/content/skills';

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="mb-6 text-2xl font-semibold">
        Skills
      </h2>
      <SkillsPlayground groups={skillGroups} />
    </section>
  );
}
