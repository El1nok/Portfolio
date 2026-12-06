'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, Check, FileText } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CopyButton } from '@/components/ui/copy-button';
import { projectTypeLabel, projectTypes, type ProjectType } from '@/config/site';
import { localeHref, type Locale } from '@/i18n/routes';
import {
  contactLimits,
  contactSchema,
  formatContact,
  type ContactData,
  type ContactValues,
} from '@/lib/contact';
import { formatBudget, formatEstimateSummary, type EstimateInput } from '@/lib/estimate';
import styles from './contact-form.module.css';

const messages = {
  ru: {
    name: 'Укажите имя (минимум 2 символа).',
    contact: 'Введите email, @username или ссылку t.me.',
    type: 'Выберите тип проекта.',
    budget: 'Сократите бюджет до 120 символов.',
    description: 'Опишите задачу (от 10 до 2 400 символов).',
    deadline: 'Сократите срок до 120 символов.',
    consent: 'Подтвердите согласие на обработку данных.',
    invalid: 'Не удалось проверить данные заявки. Проверьте поля и отправьте ещё раз.',
    spam: 'Отправка заблокирована проверкой формы. Проверьте данные или скопируйте заявку.',
    rate_limited: 'Слишком много попыток. Попробуйте позже или скопируйте заявку.',
    unconfigured: 'Отправка через Telegram пока не настроена. Заявка не отправлена.',
    delivery_failed: 'Не удалось подтвердить отправку. Попробуйте позже или скопируйте заявку.',
    too_large: 'Заявка слишком большая. Сократите текст.',
    unsupported: 'Не удалось передать заявку в нужном формате.',
  },
  en: {
    name: 'Enter your name (at least 2 characters).',
    contact: 'Enter an email, @username, or t.me profile link.',
    type: 'Choose a project type.',
    budget: 'Keep the budget under 120 characters.',
    description: 'Describe the project in 10 to 2,400 characters.',
    deadline: 'Keep the deadline under 120 characters.',
    consent: 'Confirm that you agree to data processing.',
    invalid: 'The request could not be validated. Check the fields and try again.',
    spam: 'The form check blocked this request. Check your details or copy the request.',
    rate_limited: 'Too many attempts. Try later or copy the request.',
    unconfigured: 'Telegram delivery is not configured. Your request was not sent.',
    delivery_failed: 'Delivery could not be confirmed. Try later or copy the request.',
    too_large: 'The request is too large. Shorten the text.',
    unsupported: 'The request could not be sent in the expected format.',
  },
};

type ErrorCode =
  'invalid' | 'spam' | 'rate_limited' | 'unconfigured' | 'delivery_failed' | 'too_large' | 'unsupported';
const errorCodes: ErrorCode[] = [
  'invalid',
  'spam',
  'rate_limited',
  'unconfigured',
  'delivery_failed',
  'too_large',
  'unsupported',
];
type Submission = { state: 'idle' | 'sent' } | { state: 'failed'; code: ErrorCode; data: ContactData };

export function ContactForm({
  locale,
  estimate,
  type,
}: {
  locale: Locale;
  estimate?: EstimateInput;
  type?: ProjectType;
}) {
  const [submission, setSubmission] = useState<Submission>({ state: 'idle' });
  const ru = locale === 'ru';
  const text = messages[locale];
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      contact: '',
      type: estimate?.type ?? type,
      budget: estimate ? formatBudget(estimate, locale) : '',
      description: '',
      deadline: '',
      consent: false,
      website: '',
      estimate,
    },
  });

  async function send(data: ContactData) {
    setSubmission({ state: 'idle' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (response.ok && result?.ok === true) {
        setSubmission({ state: 'sent' });
        reset();
        return;
      }
      const code = errorCodes.find((entry) => entry === result?.code) ?? 'delivery_failed';
      setSubmission({ state: 'failed', code, data });
    } catch {
      setSubmission({ state: 'failed', code: 'delivery_failed', data });
    }
  }

  function feedback(
    field: keyof Pick<
      ContactValues,
      'name' | 'contact' | 'type' | 'budget' | 'description' | 'deadline' | 'consent'
    >,
  ) {
    return errors[field] ? (
      <small id={`error-${field}`} className="field-error" role="alert">
        {text[field]}
      </small>
    ) : null;
  }

  function fieldState(field: keyof ContactValues) {
    return {
      'aria-invalid': Boolean(errors[field]),
      'aria-describedby': errors[field] ? `error-${field}` : undefined,
    };
  }

  return (
    <form
      className={styles.form}
      method="post"
      action="/api/contact"
      noValidate
      onSubmit={handleSubmit(send, () => setSubmission({ state: 'idle' }))}
      aria-busy={isSubmitting}
    >
      <noscript>
        <p className="muted">
          {ru ? 'Для отправки заявки включите JavaScript.' : 'Enable JavaScript to send a request.'}
        </p>
      </noscript>
      <div className={styles.title}>
        <p className="eyebrow eyebrow--signal">01 / {ru ? 'Бриф' : 'Brief'}</p>
        <h2>{ru ? 'Заявка на проект' : 'Project inquiry'}</h2>
      </div>
      {estimate && (
        <details className={styles.estimate}>
          <summary>
            <FileText size={17} aria-hidden="true" /> {ru ? 'Расчёт прикреплён' : 'Estimate attached'} ·{' '}
            {formatBudget(estimate, locale)}
          </summary>
          <p>{formatEstimateSummary(estimate, locale)}</p>
        </details>
      )}
      <fieldset className={styles.fields} disabled={isSubmitting}>
        <legend className="sr-only">{ru ? 'Данные заявки' : 'Project inquiry details'}</legend>
        <label className="field">
          <span>
            {ru ? 'Имя' : 'Name'} <span aria-hidden="true">*</span>
          </span>
          <input
            {...register('name')}
            {...fieldState('name')}
            autoComplete="name"
            maxLength={contactLimits.name}
            placeholder={ru ? 'Как к вам обращаться?' : 'What should I call you?'}
            required
          />
          {feedback('name')}
        </label>
        <label className="field">
          <span>
            Telegram {ru ? 'или email' : 'or email'} <span aria-hidden="true">*</span>
          </span>
          <input
            {...register('contact')}
            {...fieldState('contact')}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={contactLimits.contact}
            placeholder={ru ? '@username или email' : '@username or email'}
            required
          />
          {feedback('contact')}
        </label>
        <label className="field">
          <span>
            {ru ? 'Тип проекта' : 'Project type'} <span aria-hidden="true">*</span>
          </span>
          <select
            {...register('type')}
            {...fieldState('type')}
            defaultValue={estimate?.type ?? type ?? ''}
            required
          >
            <option value="" disabled>
              {ru ? 'Выберите направление' : 'Choose a project type'}
            </option>
            {projectTypes.map((key) => (
              <option value={key} key={key}>
                {projectTypeLabel(key, locale)}
              </option>
            ))}
          </select>
          {feedback('type')}
        </label>
        <label className="field">
          {ru ? 'Примерный бюджет' : 'Rough budget'}
          <input
            {...register('budget')}
            {...fieldState('budget')}
            maxLength={contactLimits.budget}
            placeholder={ru ? 'Например, до 30 000 ₽' : 'e.g. up to 30,000 ₽'}
          />
          {feedback('budget')}
        </label>
        <label className={`field ${styles.wide}`}>
          <span>
            {ru ? 'Описание задачи' : 'Project description'} <span aria-hidden="true">*</span>
          </span>
          <textarea
            {...register('description')}
            {...fieldState('description')}
            maxLength={contactLimits.description}
            placeholder={
              ru
                ? 'Какую задачу должен решить проект? Что уже есть?'
                : 'What should the project solve? What do you already have?'
            }
            required
          />
          {feedback('description')}
        </label>
        <label className={`field ${styles.wide}`}>
          {ru ? 'Желаемый срок выполнения' : 'Desired deadline'}
          <input
            {...register('deadline')}
            {...fieldState('deadline')}
            maxLength={contactLimits.deadline}
            placeholder={ru ? 'Например, в течение месяца' : 'e.g. within a month'}
          />
          {feedback('deadline')}
        </label>
        <div className={styles.trap} aria-hidden="true">
          <label>
            Website
            <input {...register('website')} tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className={`${styles.wide} ${styles.consent}`}>
          <label className="field">
            <input type="checkbox" {...register('consent')} {...fieldState('consent')} required />
            <span>
              {ru
                ? 'Я согласен на обработку данных для ответа на заявку.'
                : 'I agree to data processing so you can respond to my request.'}
            </span>
            {feedback('consent')}
          </label>
          <Link href={localeHref(locale, '/privacy')}>
            {ru ? 'Политика конфиденциальности' : 'Privacy policy'}
          </Link>
        </div>
      </fieldset>
      <div className={styles.actions}>
        <button type="submit" className="button button--primary" disabled={isSubmitting}>
          {isSubmitting ? (ru ? 'Отправляю…' : 'Sending…') : ru ? 'Отправить заявку' : 'Send request'}
          <ArrowUpRight aria-hidden="true" />
        </button>
        <p>{ru ? '* Обязательные поля' : '* Required fields'}</p>
      </div>
      {submission.state === 'sent' && (
        <p className={styles.success} role="status">
          <Check size={18} aria-hidden="true" />{' '}
          {ru
            ? 'Заявка отправлена. Отвечу по указанному контакту.'
            : 'Request sent. I’ll reply using the contact you provided.'}
        </p>
      )}
      {submission.state === 'failed' && (
        <div className={styles.failure}>
          <p role="alert">{text[submission.code]}</p>
          <label className="field">
            {ru ? 'Текст для ручной отправки' : 'Text for manual delivery'}
            <textarea readOnly value={formatContact(submission.data, locale)} />
          </label>
          <CopyButton
            value={formatContact(submission.data, locale)}
            locale={locale}
            label={ru ? 'Скопировать заявку' : 'Copy request'}
          />
        </div>
      )}
    </form>
  );
}
