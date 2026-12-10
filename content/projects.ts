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
  // longer write-up for the project's own page
  details: string[];
  award?: string;
  // hackathon the project was built for, when it didn't place (or results aren't out)
  event?: string;
  video?: { youtubeId: string; title: string; poster: string };
};

export const projects: Project[] = [
  {
    id: 'hindsight',
    name: 'Hindsight (Kiroween 2026)',
    dates: 'Nov 2026 - Dec 2026',
    summary:
      'A kit for practice drills where messages arrive late or never, with a replay of what you knew at each choice. Two apps run on it.',
    bullets: [
      "Night Desk: practise an RA's first duty night on your phone, then replay what had reached you when you made each choice.",
      'Dead Air: two stations that can only talk through audio tones, so you learn to keep messages short and read them back.',
      'Built with Kiro from six specs and five hooks. 1,277 tests pass, including fast-check property tests.',
      'Works offline with no login. Runs are seeded, so a whole group can play the exact same night.',
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Vitest', 'fast-check', 'Web Audio API', 'Kiro'],
    repo: 'https://github.com/mahanyasbaira/Dead-Air',
    link: { href: 'https://devpost.com/software/hindsight-g5a1pi', label: 'View on Devpost' },
    event: 'Submitted to Kiroween 2026 on Devpost',
    video: { youtubeId: 'IGCToO4u3VE', title: 'Hindsight demo for Kiroween 2026', poster: '/images/hindsight-replay.jpg' },
    details: [
      "New RAs get trained on policy, then do their first duty night alone and find out what they missed the next morning. I wanted something you could open the night before, play in ten minutes, and get wrong in private.",
      'Night Desk is a duty night on your phone. Every action costs minutes, and while you are upstairs a text comes in that nobody reads. When the night ends, the replay opens on that minute and shows what had actually reached you at each choice. A property test plays the guided night 200 times with random seeds to make sure the missed text always happens.',
      'Dead Air runs a different drill on the same kit. Two stations at an outdoor festival can only talk through sound, and if both send at once, both messages get garbled. It works solo or across two browser tabs.',
      'The shared kit holds the event log, seeded randomness, a simulated clock, a lossy channel and the replay view. A boundary check fails the build if one app reaches into the other. I built it solo for the Kiroween 2026 hackathon, using Kiro specs, hooks and steering. You can try it at dead-air-src.vercel.app.',
    ],
  },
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
    details: [
      'CS 314 at Colorado State University is a semester-long software engineering course run like a real team. Five of us built a trip planning web app in five Agile sprints, each ending in a graded release that runs on a CSU server.',
      'The app measures distances between places, builds a round trip through hundreds of stops and shortens it with 2-opt and 3-opt, and searches nearby places across cities, airports and seaports. We shipped every sprint and are now on v5.2.',
      "I was one of the most active people on the team: 182 of our 483 commits and 72 merged pull requests are mine, along with a lot of the tests and code reviews.",
    ],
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
    details: [
      "NeuroSync takes a video and predicts how the brain would respond to it, using Meta's TRIBE v2 brain encoding model.",
      'A 5-minute video runs through in under 60 seconds on a GPU. The backend is FastAPI with PostgreSQL and pgvector, and the frontend is Next.js with a Three.js view of the results.',
      'The code is open source under the MIT license.',
    ],
  },
  {
    id: 'hybridherd',
    name: 'HybridHerd',
    dates: '2026',
    summary: 'Early detection of livestock diseases using real-time data and machine learning.',
    bullets: ['Built in three days with my team. Won 1st place at Hack4Health 2026.'],
    stack: ['Machine learning'],
    link: { href: 'https://www.linkedin.com/feed/update/urn:li:activity:7447041145244925952/', label: 'More info' },
    image: { src: '/images/hack4health-podium.jpg', alt: 'Mahanyas presenting HybridHerd at the Hack4Health podium.' },
    award: '1st place, Hack4Health 2026',
    details: [
      'HybridHerd is a machine learning project for catching livestock diseases early using real-time data.',
      'My team and I built it over three days at Hack4Health 2026 at Colorado State University, and it won 1st place.',
    ],
  },
  {
    id: 'agriverse-vr',
    name: 'AgriVerse VR',
    dates: 'Nov 2025',
    summary: 'VR world where you manage crops through a drought.',
    bullets: ['Built in Unity for Meta Quest with a team of three. Won 1st place at the Systems Engineering Innovative Competition on Virtual Reality.'],
    stack: ['Unity', 'C#', 'Meta Quest'],
    link: { href: 'https://www.engr.colostate.edu/se/2025-vr-challenge/', label: 'Winners page' },
    image: { src: '/images/vr-check.png', alt: 'The AgriVerse VR team holding the 1st place check.' },
    award: '1st place, Systems Engineering Innovative Competition on Virtual Reality',
    details: [
      'AgriVerse VR puts you on a farm during a drought and has you manage your crops through it.',
      'A team of three of us built it in Unity for the Meta Quest headset. It won 1st place at the Systems Engineering Innovative Competition on Virtual Reality at CSU in 2025.',
    ],
  },
];
