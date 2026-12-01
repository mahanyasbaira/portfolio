export type Project = {
  id: string;
  name: string;
  dates: string;
  summary: string;
  bullets: string[];
  stack: string[];
  repo?: string;
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    id: 'cs314',
    name: 'Team Software Engineering Project (CS 314)',
    dates: 'Aug 2026 - Present',
    summary: 'Course project on a five-engineer Agile team.',
    bullets: [
      'I own one feature from requirements to release, and we shipped v1.1 and v1.2.',
      "Review teammates' pull requests, and merged our Maven and npm setup into one build, test and run script.",
    ],
    stack: ['Java', 'Maven', 'npm', 'Git'],
  },
  {
    id: 'neurosync',
    name: 'NeuroSync',
    dates: 'Jan 2026 - May 2026',
    summary: "Predicts how the brain responds to a video, using Meta's TRIBE v2 encoding model.",
    bullets: [
      'Processes a 5-minute video in under 60 seconds on GPU.',
      'FastAPI and pgvector backend, Next.js and Three.js frontend. Open source under MIT.',
    ],
    stack: ['FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL', 'pgvector', 'CUDA'],
    repo: 'https://github.com/mahanyasbaira/NeuroSync-Multimodal-Brain-Encoding-Model-TRIBE-v2-Inspired',
  },
  {
    id: 'hybridherd',
    name: 'HybridHerd',
    dates: '2026',
    summary: 'Machine learning app for livestock health.',
    bullets: ['Won 1st place at Hack4Health 2026.'],
    stack: ['Machine learning'],
  },
  {
    id: 'agriverse-vr',
    name: 'AgriVerse VR',
    dates: 'Nov 2025',
    summary: 'VR world where you manage crops through a drought.',
    bullets: ['Built in Unity for Meta Quest with a team of three. Won 1st place at the CSU VR Challenge.'],
    stack: ['Unity', 'C#', 'Meta Quest'],
  },
];
