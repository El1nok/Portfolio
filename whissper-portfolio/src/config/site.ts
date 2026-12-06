import type { Locale, Localized } from '@/i18n/routes';

export const projectTypes = ['telegram', 'web', 'automation', 'ai', 'api', 'support', 'other'] as const;
export type ProjectType = (typeof projectTypes)[number];
export type ServiceId = Exclude<ProjectType, 'other'>;

export interface Service {
  id: ServiceId;
  title: Localized;
  description: Localized;
  features: Localized<readonly string[]>;
  price: number;
  recurring?: boolean;
}

export type TechnologyLevel = 'used' | 'learning' | 'planned';
type TechnologyGroup = {
  name: Localized;
  items: ReadonlyArray<{ name: string; level: TechnologyLevel }>;
};

export const site = {
  name: '', // Optional public name; the alias is used when this is blank.
  alias: 'WHISSPER',
  description: {
    ru: 'Разрабатываю Telegram-ботов, современные веб-сервисы и AI-автоматизации. Превращаю идеи в удобные и функциональные цифровые решения.',
    en: 'I build Telegram bots, modern web services, and AI automations. I turn ideas into useful digital tools that work in the real world.',
  },
  tagline: {
    ru: 'Независимая разработка Telegram-ботов, веб-сервисов и автоматизаций.',
    en: 'Independent development for Telegram bots, web services, and automation.',
  },
  available: true as boolean,
  contacts: {
    telegram: '', // Public @username, not the delivery bot token.
    github: '', // Public https://github.com/... profile.
    email: '',
  },
  photo: null as { src: string; width: number; height: number; alt: Localized } | null,
  links: [] as ReadonlyArray<{ label: Localized; url: string }>,
  privacy: {
    operator: '', // Fill in the actual operator and contact channel before launch.
    retention: null as Localized | null,
  },
  services: [
    {
      id: 'telegram',
      title: { ru: 'Telegram-боты', en: 'Telegram bots' },
      price: 4900,
      description: {
        ru: 'От простого помощника до магазина или сервиса записи внутри Telegram.',
        en: 'From a small helper to a store or booking flow, right inside Telegram.',
      },
      features: {
        ru: ['Боты для бизнеса и магазины', 'Онлайн-запись и уведомления', 'Интеграции и админ-панели'],
        en: ['Business bots and stores', 'Booking and notifications', 'Integrations and admin panels'],
      },
    },
    {
      id: 'web',
      title: { ru: 'Веб-разработка', en: 'Web development' },
      price: 7900,
      description: {
        ru: 'Быстрые, адаптивные сайты и приложения с понятным интерфейсом.',
        en: 'Fast, responsive sites and apps with thoughtful interfaces.',
      },
      features: {
        ru: ['Лендинги и портфолио', 'Сайты для бизнеса', 'Веб-приложения и адаптивные интерфейсы'],
        en: ['Landing pages and portfolios', 'Business websites', 'Web apps and responsive interfaces'],
      },
    },
    {
      id: 'automation',
      title: { ru: 'Python и автоматизация', en: 'Python & automation' },
      price: 2000,
      description: {
        ru: 'Убираю повторяющиеся шаги из рабочих процессов.',
        en: 'Take repetitive steps out of your workflows.',
      },
      features: {
        ru: ['Скрипты для рутинных задач', 'Данные и таблицы', 'Связь между сервисами'],
        en: [
          'Scripts for repetitive tasks',
          'Data processing and spreadsheets',
          'Service-to-service workflows',
        ],
      },
    },
    {
      id: 'ai',
      title: { ru: 'AI-решения', en: 'AI solutions' },
      price: 12900,
      description: {
        ru: 'Подключаю языковые модели там, где они упрощают работу.',
        en: 'Use language models where they make work simpler.',
      },
      features: {
        ru: ['AI-ассистенты и чат-боты', 'Базы знаний и интеграция LLM', 'Обработка входящих обращений'],
        en: [
          'AI assistants and chatbots',
          'Knowledge bases and LLM integration',
          'Incoming request triage',
        ],
      },
    },
    {
      id: 'api',
      title: { ru: 'API и интеграции', en: 'APIs & integrations' },
      price: 3000,
      description: {
        ru: 'Соединяю инструменты, между которыми сейчас приходится переносить данные вручную.',
        en: 'Connect the tools you currently move data between by hand.',
      },
      features: {
        ru: ['REST API и webhooks', 'Подключение сторонних сервисов', 'Интеграция баз данных'],
        en: ['REST APIs and webhooks', 'Third-party service connections', 'Database integration'],
      },
    },
    {
      id: 'support',
      title: { ru: 'Техническая поддержка', en: 'Technical support' },
      price: 1490,
      recurring: true,
      description: {
        ru: 'Помогаю поддерживать существующий проект в рабочем состоянии.',
        en: 'Keep an existing project running and make small improvements.',
      },
      features: {
        ru: ['Исправление ошибок', 'Обновления и поддержка', 'Небольшие доработки'],
        en: ['Bug fixes', 'Updates and maintenance', 'Small improvements'],
      },
    },
  ] satisfies readonly Service[],
  technologies: [
    {
      name: { ru: 'Бэкенд', en: 'Backend' },
      items: [
        { name: 'Python', level: 'used' },
        { name: 'FastAPI', level: 'used' },
        { name: 'REST API', level: 'used' },
        { name: 'Telegram Bot API', level: 'used' },
      ],
    },
    {
      name: { ru: 'Фронтенд', en: 'Frontend' },
      items: [
        { name: 'HTML', level: 'used' },
        { name: 'CSS', level: 'used' },
        { name: 'JavaScript', level: 'used' },
        { name: 'TypeScript', level: 'used' },
        { name: 'React', level: 'used' },
        { name: 'Next.js', level: 'used' },
      ],
    },
    {
      name: { ru: 'Базы данных', en: 'Databases' },
      items: [
        { name: 'PostgreSQL', level: 'used' },
        { name: 'SQLite', level: 'used' },
        { name: 'MySQL', level: 'planned' },
        { name: 'Redis', level: 'used' },
      ],
    },
    {
      name: { ru: 'AI и автоматизация', en: 'AI & automation' },
      items: [
        { name: 'OpenAI API', level: 'used' },
        { name: 'LLM', level: 'used' },
        { name: 'AI Agents', level: 'learning' },
        { name: 'n8n', level: 'learning' },
        { name: 'Webhooks', level: 'used' },
      ],
    },
    {
      name: { ru: 'Инфраструктура', en: 'Infrastructure' },
      items: [
        { name: 'Docker', level: 'used' },
        { name: 'Git', level: 'used' },
        { name: 'GitHub', level: 'used' },
        { name: 'Linux', level: 'learning' },
        { name: 'VPS', level: 'planned' },
      ],
    },
  ] satisfies readonly TechnologyGroup[],
};

export function projectTypeLabel(type: ProjectType, locale: Locale) {
  return (
    site.services.find((service) => service.id === type)?.title[locale] ??
    (locale === 'ru' ? 'Другая задача' : 'Other project')
  );
}

export function publicContacts() {
  const { telegram, github, email } = site.contacts;
  const handle = telegram.trim().replace(/^@/, '');

  return [
    ...(/^[A-Za-z0-9_]{5,32}$/.test(handle)
      ? [
          {
            id: 'telegram' as const,
            label: 'Telegram',
            value: `@${handle}`,
            href: `https://t.me/${handle}`,
          },
        ]
      : []),
    ...(/^https:\/\/github\.com\/[A-Za-z0-9-]+\/?$/.test(github)
      ? [{ id: 'github' as const, label: 'GitHub', value: github, href: github }]
      : []),
    ...(/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email)
      ? [{ id: 'email' as const, label: 'Email', value: email, href: `mailto:${email}` }]
      : []),
  ];
}
