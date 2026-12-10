export type Project = {
  id: string;
  name: string;
  dates: string;
  summary: string;
  bullets: string[];
  stack: string[];
  repo?: string;
  link?: { href: string; label: string };
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    id: 'cs314',
    name: 'Trip Planner (CS 314 Team Project)',
    dates: 'Aug 2026 - Dec 2026',
    summary: 'Full-stack trip planning web app built over five Agile sprints with a five-engineer team. Now on v5.2.',
    bullets: [
      "Wrote 182 of the team's 483 commits and merged 72 pull requests.",
      'Tour optimizer uses 2-opt and 3-opt and plans a 1,004 place trip in about half a second on our server.',
      'Near and find search over MongoDB cities, MariaDB airports and 3,807 World Port Index seaports.',
      '369 JUnit tests, and we hit 100% line and branch coverage in Sprint 3.',
    ],
    stack: ['Java', 'Maven', 'MongoDB', 'MariaDB', 'JUnit', 'Postman', 'Git'],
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
    summary: 'Early detection of livestock diseases using real-time data and machine learning.',
    bullets: ['Built in three days with my team. Won 1st place at Hack4Health 2026.'],
    stack: ['Machine learning'],
    link: { href: 'https://www.linkedin.com/feed/update/urn:li:activity:7447041145244925952/', label: 'More info' },
  },
  {
    id: 'agriverse-vr',
    name: 'AgriVerse VR',
    dates: 'Nov 2025',
    summary: 'VR world where you manage crops through a drought.',
    bullets: ['Built in Unity for Meta Quest with a team of three. Won 1st place at the CSU VR Challenge.'],
    stack: ['Unity', 'C#', 'Meta Quest'],
    link: { href: 'https://www.engr.colostate.edu/se/2025-vr-challenge/', label: 'Winners page' },
  },
];
