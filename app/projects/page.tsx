import type { Metadata } from 'next';
import { PageHeader, PageShell } from '@/components/section';
import { GitHubGraph, ProjectList } from '@/components/sections/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects by Mahanyas Baira: a CS 314 trip planner, NeuroSync, HybridHerd (1st place at Hack4Health 2026) and AgriVerse VR (1st place at the CSU VR Challenge).',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHeader title="Projects">Class, hackathon and side projects. Each one has a longer write-up.</PageHeader>
      <ProjectList />
      <GitHubGraph />
    </PageShell>
  );
}
