export type Win = {
  id: string;
  place: string;
  event: string;
  date: string;
  description: string;
  image: { src: string; alt: string };
  link?: { href: string; label: string };
};

// Strongest first and last: two 1st places bracket the 2nd place.
export const wins: Win[] = [
  {
    id: 'hack4health',
    place: '1st place',
    event: 'Hack4Health 2026',
    date: '2026',
    description: 'Built HybridHerd, which detects livestock diseases early using real-time data and machine learning.',
    image: { src: '/images/hack4health-podium.jpg', alt: 'Mahanyas presenting HybridHerd at the Hack4Health podium.' },
    link: { href: 'https://www.linkedin.com/feed/update/urn:li:activity:7447041145244925952/', label: 'More info' },
  },
  {
    id: 'csu-hackathon',
    place: '2nd place',
    event: 'NASA USDA AWS Hackathon',
    date: 'Apr 2026',
    description:
      'Agricultural risk track sponsored by NASA, USDA, AWS, Databricks and Esri. Our team of four, with Vishnu Peesapati, built a ranking pipeline over 1,200+ cargo routes from USDA APHIS data that hit 90% precision in the top 10.',
    image: { src: '/images/nasa-usda-hackathon.jpg', alt: 'Recommendation letter and badges from the NASA and USDA hackathon.' },
    link: {
      href: 'https://source.colostate.edu/hackathon-connects-csu-students-with-industry-leaders-through-real-world-challenges/#:~:text=Mahanyas%20Baira',
      label: 'Featured in CSU SOURCE',
    },
  },
  {
    id: 'agriverse-vr',
    place: '1st place',
    event: 'Systems Engineering Innovative Competition on Virtual Reality',
    date: 'Nov 2025',
    description: 'Built AgriVerse VR in Unity for Meta Quest with a team of three.',
    image: { src: '/images/vr-check.png', alt: 'The AgriVerse VR team holding the 1st place check.' },
    link: { href: 'https://www.engr.colostate.edu/se/2025-vr-challenge/', label: 'Winners page' },
  },
];
