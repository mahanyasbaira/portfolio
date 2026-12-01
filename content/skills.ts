export type SkillGroup = {
  id: string;
  label: string;
  items: string[];
};

// Matches the Technical Skills section of public/Baira_Resume.pdf.
export const skillGroups: SkillGroup[] = [
  { id: 'languages', label: 'Languages', items: ['Python', 'Java', 'C', 'C++', 'C#', 'TypeScript', 'JavaScript', 'SQL', 'Bash'] },
  { id: 'frameworks', label: 'Frameworks', items: ['Flask', 'FastAPI', 'REST APIs', 'Next.js', 'Three.js', 'PyTorch', 'Unity'] },
  { id: 'ai', label: 'AI and data', items: ['NLP', 'RAG', 'llama.cpp', 'Gemini API', 'Databricks', 'ArcGIS'] },
  { id: 'infra', label: 'Infrastructure', items: ['Linux', 'AWS', 'Ansible', 'Kafka', 'Prometheus', 'Grafana', 'SLURM', 'CUDA'] },
  { id: 'data', label: 'Databases', items: ['PostgreSQL', 'pgvector'] },
  { id: 'practices', label: 'Practices', items: ['Agile', 'Git', 'GitHub', 'Maven', 'npm', 'unit testing', 'code review'] },
  { id: 'security', label: 'Security', items: ['Nessus', 'Tenable.sc'] },
];
