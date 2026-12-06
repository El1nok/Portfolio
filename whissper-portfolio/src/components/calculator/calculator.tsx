'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { projectTypeLabel } from '@/config/site';
import { localeHref, type Locale } from '@/i18n/routes';
import {
  calculateEstimate,
  defaultEstimate,
  estimateConfig,
  estimateQuery,
  estimateTypes,
  extraLabels,
  extras,
  formatBudget,
  urgencyLabels,
  type EstimateInput,
} from '@/lib/estimate';
import styles from './calculator.module.css';

export function Calculator({ locale }: { locale: Locale }) {
  const [values, setValues] = useState(defaultEstimate);
  const result = calculateEstimate(values);
  const ru = locale === 'ru';
  const { min, max } = estimateConfig.featureLimits;

  function update<Key extends keyof EstimateInput>(field: Key, value: EstimateInput[Key]) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  return (
    <div className={styles.calculator}>
      <div className={styles.controls}>
        <p className="eyebrow eyebrow--signal">01 / {ru ? 'Параметры' : 'Inputs'}</p>
        <div className={styles.selects}>
          <label className="field">
            {ru ? 'Тип проекта' : 'Project type'}
            <select
              value={values.type}
              onChange={(event) => update('type', event.target.value as EstimateInput['type'])}
            >
              {estimateTypes.map((type) => (
                <option key={type} value={type}>
                  {projectTypeLabel(type, locale)}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            {ru ? 'Срочность' : 'Priority'}
            <select
              value={values.urgency}
              onChange={(event) => update('urgency', event.target.value as EstimateInput['urgency'])}
            >
              {Object.entries(urgencyLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label[locale]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className={`field ${styles.featureSlider}`}>
          <span>
            {ru ? 'Количество функций' : 'Number of features'}{' '}
            <output aria-hidden="true">{values.features}</output>
          </span>
          <input
            type="range"
            min={min}
            max={max}
            value={values.features}
            onChange={(event) => update('features', event.target.valueAsNumber)}
          />
        </label>
        <fieldset className={styles.options}>
          <legend>{ru ? 'Дополнения' : 'Add-ons'}</legend>
          {extras.map((key) => (
            <label key={key}>
              <input
                type="checkbox"
                checked={values[key]}
                onChange={(event) => update(key, event.target.checked)}
              />
              <Check size={14} aria-hidden="true" />
              {extraLabels[key][locale]}
            </label>
          ))}
        </fieldset>
      </div>
      <aside className={styles.summary}>
        <p className="eyebrow eyebrow--signal">02 / {ru ? 'Оценка' : 'Estimate'}</p>
        <div aria-live="polite" aria-atomic="true" className={styles.readout}>
          <div>
            <p>{ru ? 'Ориентировочная стоимость' : 'Estimated cost'}</p>
            <p className={styles.amount}>{formatBudget(values, locale)}</p>
          </div>
          <div>
            <p>{ru ? 'Ориентировочный срок' : 'Estimated timeline'}</p>
            <p className={styles.time}>
              {result.minDays}–{result.maxDays} {ru ? 'раб. дн.' : 'business days'}
            </p>
          </div>
        </div>
        <p className={styles.disclaimer}>
          {ru
            ? 'Это предварительный диапазон, не оферта. Срок и стоимость уточняются после обсуждения. Сторонние сервисы оплачиваются отдельно.'
            : 'This is a preliminary range, not a quote. We’ll confirm price and timing after discussing the scope. Third-party costs are separate.'}
        </p>
        <Link
          className="button button--primary"
          href={localeHref(locale, `/contact?${estimateQuery(values)}`)}
        >
          {ru ? 'Отправить расчёт' : 'Send estimate'} <ArrowUpRight aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
}
