import { describe, expect, it } from 'vitest';
import {
  calculateEstimate,
  defaultEstimate,
  estimateQuery,
  estimateSchema,
  formatEstimateSummary,
  readEstimate,
} from '@/lib/estimate';

const baseline = { minPrice: 4900, maxPrice: 6300, minDays: 5, maxDays: 8 };

describe('project estimates', () => {
  it('starts at the advertised Telegram price and shows a range', () => {
    expect(calculateEstimate(defaultEstimate)).toEqual(baseline);
  });

  it('adds scope and integrations then applies urgency', () => {
    const inputs = { ...defaultEstimate, features: 5, payments: true, database: true };
    expect(calculateEstimate(inputs)).toEqual({
      minPrice: 14400,
      maxPrice: 18400,
      minDays: 13,
      maxDays: 19,
    });
    const rush = calculateEstimate({ ...inputs, urgency: 'rush' });
    expect(rush.minPrice).toBeGreaterThan(14400);
    expect(rush.maxDays).toBeLessThan(19);
  });

  it('uses the service base when the project type changes', () => {
    expect(calculateEstimate({ ...defaultEstimate, type: 'web' }).minPrice).toBe(7900);
    expect(calculateEstimate({ ...defaultEstimate, type: 'ai' }).minDays).toBe(9);
  });

  it('rejects invalid counts, project types, and client-supplied prices', () => {
    for (const invalid of [
      { features: 0 },
      { features: 13 },
      { features: 2.5 },
      { urgency: 'instant' },
      { type: 'support' },
      { minPrice: 1 },
    ]) {
      expect(estimateSchema.safeParse({ ...defaultEstimate, ...invalid }).success).toBe(false);
    }
  });

  it('transfers all selected options to the inquiry in either language', () => {
    const estimate = {
      ...defaultEstimate,
      admin: true,
      deploy: true,
      ai: true,
      urgency: 'rush' as const,
    };
    const query = Object.fromEntries(new URLSearchParams(estimateQuery(estimate)));
    expect(readEstimate(query)).toEqual(estimate);
    expect(readEstimate({ ...query, features: ['2', '3'] })).toBeUndefined();
    expect(readEstimate({ ...query, admin: 'unexpected' })).toBeUndefined();
    expect(formatEstimateSummary(estimate, 'ru')).toContain('Размещение на сервере');
    expect(formatEstimateSummary(estimate, 'en')).toContain('Server deployment');
  });
});
