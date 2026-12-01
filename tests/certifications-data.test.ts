import { describe, it, expect } from 'vitest';
import { certifications } from '@/content/certifications';

describe('certifications data integrity', () => {
  it('has unique ids', () => {
    const ids = certifications.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('lists Cloud Practitioner before AI Practitioner', () => {
    expect(certifications.map((c) => c.id)).toEqual(['aws-cloud-practitioner', 'aws-ai-practitioner']);
  });

  it('every cert links to an https verification page', () => {
    for (const c of certifications) {
      expect(c.verifyUrl).toMatch(/^https:\/\//);
    }
  });
});
