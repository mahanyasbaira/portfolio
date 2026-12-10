import { certifications } from '@/content/certifications';
import { experiences } from '@/content/experience';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { skillGroups } from '@/content/skills';
import { wins } from '@/content/wins';

// Plain markdown for AI assistants and crawlers (the llms.txt convention).
// Built from the same content files as the page, so it never drifts.

const site = profile.siteUrl;

function header() {
  return [
    `# ${profile.name}`,
    '',
    `> ${profile.name} is a Computer Science student at Colorado State University in ${profile.location}. Mahanyas works on monitoring and provisioning for a Linux GPU cluster at CSU and builds ML and web projects. ${profile.availability}`,
    '',
    `- Website: ${site}`,
    `- LinkedIn: ${profile.links.linkedin}`,
    `- GitHub: ${profile.links.github}`,
    `- Resume (PDF): ${site}${profile.links.resume}`,
    `- Email: ${profile.email}`,
    `- Education: ${profile.education}`,
  ].join('\n');
}

export function llmsIndex() {
  return [
    header(),
    '',
    '## Pages',
    '',
    `- [Full profile](${site}/llms-full.txt): experience, projects, awards, skills and certifications in one file`,
    `- [Portfolio](${site}/): the human version of this site`,
    `- [Experience](${site}/experience): jobs, with a manager recommendation`,
    `- [Projects](${site}/projects): every project with a link to its write-up`,
    `- [About](${site}/about): skills, certifications and hackathon results`,
    `- [Contact](${site}/contact): email, LinkedIn and a contact form`,
    `- [Resume](${site}${profile.links.resume}): one page PDF`,
    '',
    '## Experience',
    '',
    ...experiences.map((e) => `- ${e.role}, ${e.org} (${e.dates})`),
    '',
    '## Projects',
    '',
    ...projects.map((p) => `- [${p.name}](${site}/projects/${p.id}) (${p.dates}): ${p.summary}`),
    '',
    '## Awards',
    '',
    ...wins.map((w) => `- ${w.place}, ${w.event} (${w.date})`),
    '',
  ].join('\n');
}

export function llmsFull() {
  const out: string[] = [header(), ''];
  out.push('## Experience', '');
  for (const e of experiences) {
    out.push(`### ${e.role}, ${e.org}`, `${e.location}, ${e.dates}`, '');
    out.push(...e.bullets.map((b) => `- ${b}`));
    out.push('', `Tech: ${e.stack.join(', ')}`, '');
  }
  out.push('## Projects', '');
  for (const p of projects) {
    out.push(`### ${p.name}`, `${p.dates}. ${p.summary}`, '');
    out.push(...p.bullets.map((b) => `- ${b}`));
    out.push('', `Tech: ${p.stack.join(', ')}`);
    if (p.repo) out.push(`Code: ${p.repo}`);
    if (p.link) out.push(`${p.link.label}: ${p.link.href}`);
    out.push('');
  }
  out.push('## Awards', '');
  for (const w of wins) {
    out.push(`- ${w.place}, ${w.event} (${w.date}). ${w.description}${w.link ? ` ${w.link.href}` : ''}`);
  }
  out.push('', '## Skills', '');
  out.push(...skillGroups.map((g) => `- ${g.label}: ${g.items.join(', ')}`));
  out.push('', '## Certifications', '');
  out.push(...certifications.map((c) => `- ${c.name}, ${c.issuer}, ${c.date}. Verify: ${c.verifyUrl}`));
  out.push('');
  return out.join('\n');
}
