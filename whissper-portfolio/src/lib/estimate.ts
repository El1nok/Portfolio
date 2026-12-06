import { z } from 'zod';
import { projectTypeLabel, site, type ServiceId } from '@/config/site';
import type { Locale, Localized, SearchValues } from '@/i18n/routes';

export const estimateTypes = ['telegram', 'web', 'automation', 'ai', 'api', 'other'] as const;
export const extras = ['admin', 'database', 'payments', 'ai', 'deploy'] as const;
type Extra = (typeof extras)[number];

export const estimateConfig = {
  featureLimits: { min: 1, max: 12 },
  includedFeatures: 2,
  perFeature: { price: 1250, days: 1 },
  baseDays: { telegram: 5, web: 7, automation: 3, ai: 9, api: 4, other: 6 },
  otherBase: 5000,
  extras: {
    admin: { price: 4500, days: 3 },
    database: { price: 2200, days: 2 },
    payments: { price: 3500, days: 3 },
    ai: { price: 5500, days: 3 },
    deploy: { price: 2500, days: 1 },
  } satisfies Record<Extra, { price: number; days: number }>,
  rush: { price: 1.3, days: 0.72 },
  range: { price: 1.28, days: 1.45 },
};

export const estimateSchema = z.strictObject({
  type: z.enum(estimateTypes),
  features: z.number().int().min(estimateConfig.featureLimits.min).max(estimateConfig.featureLimits.max),
  admin: z.boolean(),
  database: z.boolean(),
  payments: z.boolean(),
  ai: z.boolean(),
  deploy: z.boolean(),
  urgency: z.enum(['standard', 'rush']),
});

export type EstimateInput = z.infer<typeof estimateSchema>;

export const defaultEstimate: EstimateInput = {
  type: 'telegram',
  features: estimateConfig.includedFeatures,
  admin: false,
  database: false,
  payments: false,
  ai: false,
  deploy: false,
  urgency: 'standard',
};

export const extraLabels: Record<Extra, Localized> = {
  admin: { ru: 'Админ-панель', en: 'Admin panel' },
  database: { ru: 'База данных', en: 'Database' },
  payments: { ru: 'Приём платежей', en: 'Payments' },
  ai: { ru: 'Дополнительная AI-интеграция', en: 'Additional AI integration' },
  deploy: { ru: 'Размещение на сервере', en: 'Server deployment' },
};

export const urgencyLabels = {
  standard: { ru: 'Стандартная', en: 'Standard' },
  rush: { ru: 'Срочная', en: 'Rush' },
} satisfies Record<EstimateInput['urgency'], Localized>;

export function servicePrice(id: ServiceId) {
  const service = site.services.find((entry) => entry.id === id);
  if (!service) throw new Error(`Missing service price for ${id}`);
  return service.price;
}

export function calculateEstimate(input: EstimateInput) {
  const config = estimateConfig;
  const featureCount = Math.max(0, input.features - config.includedFeatures);
  let price =
    (input.type === 'other' ? config.otherBase : servicePrice(input.type)) +
    featureCount * config.perFeature.price;
  let days = config.baseDays[input.type] + featureCount * config.perFeature.days;

  for (const extra of extras) {
    if (!input[extra]) continue;
    price += config.extras[extra].price;
    days += config.extras[extra].days;
  }

  if (input.urgency === 'rush') {
    price *= config.rush.price;
    days *= config.rush.days;
  }

  const minPrice = Math.ceil(price / 100) * 100;
  const maxPrice = Math.ceil((price * config.range.price) / 100) * 100;
  const minDays = Math.max(1, Math.ceil(days));
  const maxDays = Math.max(minDays + 1, Math.ceil(days * config.range.days));
  return { minPrice, maxPrice, minDays, maxDays };
}

export function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === 'ru' ? 'ru-RU' : 'en-US').format(value);
}

export function formatBudget(input: EstimateInput, locale: Locale) {
  const { minPrice, maxPrice } = calculateEstimate(input);
  return `${formatNumber(minPrice, locale)}–${formatNumber(maxPrice, locale)} ₽`;
}

export function formatEstimateSummary(input: EstimateInput, locale: Locale) {
  const ru = locale === 'ru';
  const { minDays, maxDays } = calculateEstimate(input);
  const selected = extras.filter((extra) => input[extra]).map((extra) => extraLabels[extra][locale]);
  return [
    `${ru ? 'Тип проекта' : 'Project type'}: ${projectTypeLabel(input.type, locale)}`,
    `${ru ? 'Количество функций' : 'Number of features'}: ${input.features}`,
    `${ru ? 'Дополнения' : 'Add-ons'}: ${selected.join(', ') || (ru ? 'нет' : 'none')}`,
    `${ru ? 'Срочность' : 'Priority'}: ${urgencyLabels[input.urgency][locale]}`,
    `${ru ? 'Предварительная оценка' : 'Preliminary estimate'}: ${formatBudget(input, locale)} · ${minDays}–${maxDays} ${ru ? 'раб. дн.' : 'business days'}`,
  ].join('\n');
}

export function estimateQuery(input: EstimateInput) {
  return new URLSearchParams({
    estimate: '1',
    type: input.type,
    features: String(input.features),
    urgency: input.urgency,
    ...Object.fromEntries(extras.filter((extra) => input[extra]).map((extra) => [extra, '1'])),
  }).toString();
}

export function readEstimate(params: SearchValues): EstimateInput | undefined {
  if (
    params.estimate !== '1' ||
    typeof params.features !== 'string' ||
    !/^\d{1,2}$/.test(params.features)
  )
    return;
  if (extras.some((extra) => params[extra] !== undefined && params[extra] !== '1')) return;
  const result = estimateSchema.safeParse({
    type: params.type,
    features: Number(params.features),
    urgency: params.urgency,
    ...Object.fromEntries(extras.map((extra) => [extra, params[extra] === '1'])),
  });
  return result.success ? result.data : undefined;
}
