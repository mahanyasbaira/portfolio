import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SkillsSection } from '@/components/sections/skills';
import { skillGroups } from '@/content/skills';

describe('SkillsSection', () => {
  it('renders every skill group label', () => {
    render(<SkillsSection />);
    for (const group of skillGroups) {
      expect(screen.getByText(group.label)).toBeInTheDocument();
    }
  });

  it('renders every skill as a pill', () => {
    render(<SkillsSection />);
    const pills = screen.getAllByRole('listitem').map((li) => li.textContent);
    for (const group of skillGroups) {
      for (const item of group.items) {
        expect(pills).toContain(item);
      }
    }
  });
});
