import { ArrowUpRight, AtSign, Github, Send } from 'lucide-react';
import { ContactForm } from '@/components/forms/contact-form';
import { Availability } from '@/components/ui/availability';
import { CopyButton } from '@/components/ui/copy-button';
import { PageIntro } from '@/components/ui/section-head';
import { projectTypes, publicContacts } from '@/config/site';
import { pages } from '@/i18n/content';
import type { Locale, SearchValues } from '@/i18n/routes';
import { estimateQuery, readEstimate } from '@/lib/estimate';
import styles from './contact-page.module.css';

const icons = { telegram: Send, github: Github, email: AtSign };

export function ContactPage({ locale, params }: { locale: Locale; params: SearchValues }) {
  const ru = locale === 'ru';
  const estimate = readEstimate(params);
  const type = projectTypes.find((key) => key === params.type);
  const contacts = publicContacts();
  return (
    <div className="page-enter">
      <PageIntro
        label={ru ? 'Контакты / Начало работы' : 'Contact / Start here'}
        title={ru ? 'Обсудим вашу задачу.' : 'Let’s talk about your project.'}
        description={pages.contact[locale].description}
      />
      <div className={`shell page-bottom ${styles.grid}`}>
        <ContactForm
          key={estimate ? estimateQuery(estimate) : (type ?? 'blank')}
          locale={locale}
          estimate={estimate}
          type={type}
        />
        <aside className={styles.aside}>
          <p className="eyebrow eyebrow--signal">02 / {ru ? 'Связь' : 'Get in touch'}</p>
          <h2>{ru ? 'Напрямую со мной' : 'Talk to me directly'}</h2>
          <p>
            {ru
              ? 'Сообщение читает разработчик. Если у вас пока нет подробного ТЗ, достаточно коротко описать задачу.'
              : 'Your request goes to the developer. If you don’t have a detailed brief yet, a short description is enough.'}
          </p>
          <Availability locale={locale} />
          {contacts.length > 0 && (
            <ul className={styles.contacts}>
              {contacts.map(({ id, label, value, href }) => {
                const Icon = icons[id];
                return (
                  <li key={id}>
                    <a href={href}>
                      <Icon size={16} aria-hidden="true" />
                      <span>
                        <b>{label}</b>
                        <br />
                        {value}
                      </span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <CopyButton
                      locale={locale}
                      value={value}
                      label={ru ? `Копировать ${label}` : `Copy ${label}`}
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
}
