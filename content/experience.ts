export type Experience = {
  id: string;
  role: string;
  org: string;
  location: string;
  dates: string;
  bullets: string[];
  stack: string[];
  logo: string;
  logoWide?: boolean;
  recommendation?: { quote: string; author: string; title: string; date: string; href: string };
  press?: { label: string; href: string };
  color: 'purple' | 'green' | 'amber' | 'pink';
};

export const experiences: Experience[] = [
  {
    id: 'infra',
    role: 'Software Developer Intern, Infrastructure',
    org: 'Scott Jr. Bioengineering, CSU',
    location: 'Fort Collins, CO',
    dates: 'Mar 2025 - Present',
    bullets: [
      'Maintain Prometheus and Grafana monitoring for a 14-node Linux GPU cluster used by 150+ researchers.',
      'Wrote Ansible pipelines for server provisioning, which cut deployment time 40%.',
      'Take on-call for Kafka and Linux incidents, and built a llama.cpp tool that searches our runbooks.',
    ],
    logo: '/images/logos/engineering.png',
    color: 'purple',
    stack: ['Ansible', 'Prometheus', 'Grafana', 'Kafka', 'Python', 'llama.cpp', 'Linux'],
  },
  {
    id: 'cyber',
    role: 'Software Engineer Intern, Cybersecurity',
    org: 'Division of IT, CSU',
    location: 'Fort Collins, CO',
    dates: 'May 2025 - Dec 2025',
    bullets: [
      'Built Flask services and scheduled SQL jobs to triage Nessus and Tenable.sc results for 10,000+ devices, cutting analyst response time 60%.',
      'Rewrote Bash scripts as tested Python packages covering 5,000+ endpoints, so reports run 2.4x faster.',
      'Wrote runbooks and technical docs with the security analysts, and made a phishing awareness infographic for students.',
    ],
    logo: '/images/logos/csu-system.png',
    logoWide: true,
    recommendation: {
      quote:
        "Mahanyas was a great addition to our Cybersecurity internship team. He has the technical chops to get things done and figure out what he doesn't know. He also displayed good skill in managing projects and moving items forward without direct intervention.",
      author: 'Kirk Wilkinson',
      title: 'Managed Mahanyas directly on the cybersecurity team',
      date: 'Jan 2026',
      href: 'https://www.linkedin.com/in/mahanyasbaira/details/recommendations/',
    },
    press: {
      label: 'Quoted in The Rocky Mountain Collegian',
      href: 'https://collegian.com/articles/featured/2025/09/category-news-csu-system-it-dept-staff-interns-guard-against-student-scams/#:~:text=Mahanyas%20Baira%2C%20another%20cybersecurity%20intern',
    },
    color: 'green',
    stack: ['Python', 'Flask', 'SQL', 'Nessus', 'Tenable.sc', 'Bash'],
  },
  {
    id: 'ml-research',
    role: 'Machine Learning Research Assistant',
    org: 'Department of Computer Science, CSU',
    location: 'Fort Collins, CO',
    dates: 'Sep 2025 - May 2026',
    bullets: [
      'Built an NLP classifier over 11,000+ team interactions and raised F1 from 0.70 to 0.75 with feature engineering.',
      "Ran distributed PyTorch training on CSU's Falcon HPC cluster and AWS.",
    ],
    logo: '/images/logos/computer-science.svg',
    color: 'amber',
    stack: ['Python', 'PyTorch', 'NLP', 'AWS', 'SLURM'],
  },
];
