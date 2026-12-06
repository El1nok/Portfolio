import Link from 'next/link';
import { PageIntro } from '@/components/ui/section-head';
import { publicContacts, site } from '@/config/site';
import { pages } from '@/i18n/content';
import { localeHref, type Locale } from '@/i18n/routes';
import styles from './pages.module.css';

export function PrivacyPage({ locale }: { locale: Locale }) {
  const ru = locale === 'ru';
  const contact =
    publicContacts().find(({ id }) => id === 'email') ??
    publicContacts().find(({ id }) => id === 'telegram');
  return (
    <div className="page-enter">
      <PageIntro
        label={ru ? 'Данные / Правила' : 'Data / Policy'}
        title={pages.privacy[locale].title}
        description={pages.privacy[locale].description}
      />
      <div className={`${styles.prose} page-bottom`}>
        {(!site.privacy.operator || !site.privacy.retention || !contact) && (
          <aside>
            {ru
              ? 'Эта версия описывает работу формы. Перед публикацией владелец сайта должен указать оператора данных, контакт для обращений и срок хранения.'
              : 'This version describes how the form works. Before launch, the site owner needs to identify the data controller and add a privacy contact and retention period.'}
          </aside>
        )}
        <section>
          <h2>{ru ? 'Оператор данных' : 'Data controller'}</h2>
          <p>
            {site.privacy.operator ||
              (ru
                ? 'Сайтом управляет независимый разработчик под псевдонимом WHISSPER.'
                : 'This site is operated by the independent developer WHISSPER.')}
          </p>
        </section>
        <section>
          <h2>{ru ? 'Что передаётся при отправке' : 'What the form sends'}</h2>
          <p>
            {ru
              ? 'Форма передаёт имя, Telegram или email, тип проекта, описание, согласие и, если вы их указали, бюджет, срок и параметры расчёта. Эти данные нужны, чтобы рассмотреть заявку, ответить и обсудить условия работы. Не указывайте пароли, банковские реквизиты или данные других людей.'
              : 'The form sends your name, Telegram or email, project type, description, consent, and any budget, deadline, or estimate details you include. I use these details to review your request, reply, and discuss the work. Do not include passwords, banking details, or other people’s information.'}
          </p>
        </section>
        <section>
          <h2>{ru ? 'Доставка и защита от спама' : 'Delivery and spam protection'}</h2>
          <p>
            {ru
              ? 'После проверки сервер отправляет заявку в настроенный чат через Telegram Bot API. Сайт не сохраняет заявки в собственной базе. Для ограничения частоты запросов используются временные счётчики; при подключённом Upstash они хранятся в Redis с коротким сроком жизни. Хостинг может вести технические журналы, а Telegram обрабатывает сообщения по своим правилам.'
              : 'After validation, the server sends your request to a configured chat through the Telegram Bot API. The site does not keep a separate inquiry database. Temporary counters limit request frequency; when Upstash is enabled, the counters live briefly in Redis. The hosting provider may record technical logs, and Telegram handles messages under its own policies.'}
          </p>
        </section>
        <section>
          <h2>{ru ? 'Хранение и удаление' : 'Retention and deletion'}</h2>
          <p>
            {site.privacy.retention?.[locale] ??
              (ru
                ? 'Отправленная заявка остаётся в чате получателя. Владелец сайта уточнит срок хранения до публичного запуска.'
                : 'Sent inquiries remain in the receiving chat. The site owner will specify a retention period before public launch.')}
          </p>
          <p>
            {ru
              ? 'Чтобы запросить исправление или удаление данных либо отозвать согласие, '
              : 'To request correction, deletion, or withdrawal of consent, '}
            {contact ? (
              <a href={contact.href}>
                {ru ? `напишите: ${contact.value}` : `write to ${contact.value}`}
              </a>
            ) : (
              <Link href={localeHref(locale, '/contact')}>
                {ru ? 'свяжитесь со мной' : 'contact me'}
              </Link>
            )}
            .
          </p>
        </section>
        <section>
          <h2>{ru ? 'Язык, файлы cookie и копирование' : 'Language, cookies, and copying'}</h2>
          <p>
            {ru
              ? 'Язык определяется адресом страницы. Сайт не использует cookie для выбора языка и не подключает аналитические или рекламные трекеры. Кнопка копирования по вашему действию записывает текст в буфер обмена, но не отправляет его автоматически.'
              : 'The page URL determines the language. This site does not use a language cookie, analytics, or advertising trackers. When you use a copy button, the text is copied to your clipboard and is not sent automatically.'}
          </p>
        </section>
      </div>
    </div>
  );
}
