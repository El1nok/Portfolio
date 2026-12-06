import { describe, expect, it } from 'vitest';

import { getProject, isValidProjectLink, projects } from '@/data/projects';

describe('project catalogue', () => {
  it('keeps the requested editorial order', () => {
    expect(projects.map((project) => project.slug)).toEqual([
      'telegram-stars-shop',
      'risk-radar',
      'booking-bot',
      'ai-support-assistant',
      'submanager',
    ]);
  });

  it('exposes a stable lookup by slug', () => {
    expect(getProject('telegram-stars-shop')?.name).toBe('Telegram Stars Shop');
    expect(getProject('not-a-project')).toBeUndefined();
  });

  it('has bilingual content and a status for every project', () => {
    for (const project of projects) {
      expect(project.name).toBeTruthy();
      expect(project.description.ru).toBeTruthy();
      expect(project.description.en).toBeTruthy();
      expect(project.statusLabel.ru).toBeTruthy();
      expect(project.statusLabel.en).toBeTruthy();
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.functionality.length).toBeGreaterThan(0);
      expect(project.verification.note.ru).toBeTruthy();
      expect(project.verification.note.en).toBeTruthy();
    }
  });

  it('separates the source-reviewed project from proposed work', () => {
    expect(projects[0].verification.level).toBe('source-reviewed');
    expect(projects.slice(1).every((project) => project.verification.level === 'proposed')).toBe(true);
    expect(projects.slice(1).every((project) => project.status !== 'implemented')).toBe(true);
  });

  it('supports a visual fallback contract for projects without screenshots', () => {
    expect(
      projects.every(
        (project) => project.screenshots === undefined || Array.isArray(project.screenshots),
      ),
    ).toBe(true);
    expect(projects.every((project) => project.mockup || project.screenshots?.length)).toBe(true);
  });

  it('accepts only explicit secure outbound links', () => {
    expect(isValidProjectLink('https://github.com/example/project')).toBe(true);
    expect(isValidProjectLink(undefined)).toBe(false);
    expect(isValidProjectLink('http://github.com/example/project')).toBe(false);
    expect(isValidProjectLink('/projects/project')).toBe(false);
  });
});
