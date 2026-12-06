import { z } from 'zod';
import { projectTypeLabel, projectTypes } from '@/config/site';
import type { Locale } from '@/i18n/routes';
import { estimateSchema, formatEstimateSummary } from '@/lib/estimate';

export const contactLimits = {
  nameMin: 2,
  name: 100,
  contact: 254,
  budget: 120,
  descriptionMin: 10,
  description: 2400,
  deadline: 120,
} as const;

// Keep field labels on their own lines and reject control and bidi formatting characters.
const unsafeText = /[\p{Cc}\p{Cs}\u2028\u2029\u202a-\u202e\u2066-\u2069]/u;
const email = z.email();
const telegram = /^(?:@[a-z][a-z0-9_]{4,31}|(?:https:\/\/)?t\.me\/[a-z][a-z0-9_]{4,31}\/?)$/i;

function singleLine(max: number, min = 0) {
  return z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine((value) => !unsafeText.test(value), 'Enter a single line of text.');
}

export const contactSchema = z.strictObject({
  name: singleLine(contactLimits.name, contactLimits.nameMin),
  contact: singleLine(contactLimits.contact, 1).refine(
    (value) => email.safeParse(value).success || telegram.test(value),
    'Enter an email address or a Telegram username.',
  ),
  type: z.enum(projectTypes),
  budget: singleLine(contactLimits.budget),
  description: z
    .string()
    .trim()
    .min(contactLimits.descriptionMin)
    .max(contactLimits.description)
    .transform((value) => value.replace(/\r\n?/g, '\n'))
    .refine((value) => !unsafeText.test(value.replace(/[\t\n]/g, '')), 'Enter plain text.'),
  deadline: singleLine(contactLimits.deadline),
  consent: z.boolean().refine((value) => value, 'Consent is required.'),
  website: z.string().optional(),
  estimate: estimateSchema.optional(),
});

export type ContactValues = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

const labels = {
  ru: {
    title: 'Новая заявка — WHISSPER',
    name: 'Имя',
    contact: 'Контакт',
    type: 'Тип проекта',
    budget: 'Бюджет',
    deadline: 'Желаемый срок',
    consent: 'Согласие на обработку данных: Да',
    description: 'Описание задачи',
    notSpecified: 'Не указан',
  },
  en: {
    title: 'New project inquiry — WHISSPER',
    name: 'Name',
    contact: 'Contact',
    type: 'Project type',
    budget: 'Budget',
    deadline: 'Target deadline',
    consent: 'Consent to data processing: Yes',
    description: 'Project description',
    notSpecified: 'Not specified',
  },
} as const;

export function formatContact(values: ContactData, locale: Locale): string {
  const copy = labels[locale];
  const details = [
    `${copy.name}: ${values.name}`,
    `${copy.contact}: ${values.contact}`,
    `${copy.type}: ${projectTypeLabel(values.type, locale)}`,
    `${copy.budget}: ${values.budget || copy.notSpecified}`,
    `${copy.deadline}: ${values.deadline || copy.notSpecified}`,
    copy.consent,
  ];

  const sections = [copy.title, details.join('\n')];
  if (values.estimate) {
    sections.push(formatEstimateSummary(values.estimate, locale));
  }
  sections.push(`${copy.description}:\n${values.description}`);
  return sections.join('\n\n');
}
