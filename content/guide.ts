// What the parrot says on each home panel, in the same order as the panels.
// The text is the caption; the audio is the same words read aloud.
export type GuideLine = { text: string; audio?: string };

export const guide: GuideLine[] = [
  {
    text: "Hi there! I'll show you around. This is Mahanyas Baira, a computer science student at Colorado State University. He's looking for a software engineering internship for Summer 2027.",
    audio: '/audio/guide/intro.m4a',
  },
  {
    text: "Right now, he works as a software developer intern on infrastructure at Scott Bioengineering, at CSU. He keeps the monitoring running for a 14-node Linux GPU cluster that 150+ researchers use, and his Ansible pipelines cut server setup time by 40%. Before that, he automated cybersecurity work for CSU's Division of IT.",
    audio: '/audio/guide/experience.m4a',
  },
  {
    text: "His most recent project is Hindsight, built for the Kiroween hackathon. It's a kit for practice drills where messages arrive late, or never, with a replay of what you knew at each choice. He also won 1st place at Hack4Health with HybridHerd.",
    audio: '/audio/guide/projects.m4a',
  },
  {
    text: 'Want to talk to him? Send a message right here, or find him on LinkedIn. Thanks for stopping by!',
    audio: '/audio/guide/contact.m4a',
  },
];
