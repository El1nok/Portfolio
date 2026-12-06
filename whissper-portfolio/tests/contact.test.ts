import { describe, expect, it } from 'vitest';
import { contactSchema, formatContact } from '@/lib/contact';

const validContact = {
  name: 'Алексей',
  contact: '@alexey_dev',
  type: 'web' as const,
  budget: '',
  description: 'Нужен небольшой адаптивный сайт с формой заявки.',
  deadline: '',
  consent: true,
  website: '',
};

describe('contact schema', () => {
  it('accepts a valid Telegram contact and trims text fields', () => {
    const result = contactSchema.safeParse({
      ...validContact,
      name: '  Алексей  ',
      description: '  Нужен небольшой адаптивный сайт с формой заявки.  ',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Алексей');
      expect(result.data.description).toBe('Нужен небольшой адаптивный сайт с формой заявки.');
    }
  });

  it('accepts email and Telegram profile URLs', () => {
    expect(contactSchema.safeParse({ ...validContact, contact: 'client@example.com' }).success).toBe(
      true,
    );
    expect(contactSchema.safeParse({ ...validContact, contact: 'https://t.me/client_1' }).success).toBe(
      true,
    );
  });

  it('requires consent, a supported type, and a meaningful description', () => {
    for (const invalid of [
      { consent: false },
      { consent: undefined },
      { type: 'unknown' },
      { contact: 'not-an-address' },
      { description: 'short' },
    ]) {
      expect(contactSchema.safeParse({ ...validContact, ...invalid }).success).toBe(false);
    }
    expect(contactSchema.safeParse({ ...validContact, type: 'support' }).success).toBe(true);
  });

  it('rejects unknown keys and unsafe control characters', () => {
    expect(contactSchema.safeParse({ ...validContact, extra: 'unexpected' }).success).toBe(false);
    expect(contactSchema.safeParse({ ...validContact, name: 'A\u0000lice' }).success).toBe(false);
    expect(contactSchema.safeParse({ ...validContact, description: 'line\u202ehidden' }).success).toBe(
      false,
    );
  });

  it('formats the owner message with Russian labels and an estimate', () => {
    const parsed = contactSchema.parse({
      ...validContact,
      estimate: {
        type: 'web',
        features: 3,
        admin: true,
        database: false,
        payments: false,
        ai: false,
        deploy: true,
        urgency: 'standard',
      },
    });
    const message = formatContact(parsed, 'ru');
    expect(message).toContain('Новая заявка — WHISSPER');
    expect(message).toContain('Тип проекта: Веб-разработка');
    expect(message).toContain('Описание задачи:');
    expect(message).toContain('Предварительная оценка:');
  });
});
