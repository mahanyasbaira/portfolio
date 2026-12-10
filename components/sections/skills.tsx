import { Section } from '@/components/section';
import { SkillsPlayground } from '@/components/skills-playground';
import { skillGroups } from '@/content/skills';

export function SkillsSection() {
  return (
    <Section id="skills" eyebrow="Tools I use" title="Skills">
      <SkillsPlayground groups={skillGroups} />
    </Section>
  );
}
