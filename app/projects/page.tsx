import type { Metadata } from 'next';
import { ProjectsSection } from '@/components/sections/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects by Mahanyas Baira: Hindsight for Kiroween 2026, a CS 314 trip planner, NeuroSync, HybridHerd (1st place at Hack4Health 2026) and AgriVerse VR (1st place at the CSU VR Challenge).',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <ProjectsSection as="h1" />
    </div>
  );
}
