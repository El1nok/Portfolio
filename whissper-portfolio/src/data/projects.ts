import type { Localized } from '@/i18n/routes';

/**
 * A small, typed content model keeps the catalogue independent from the pages
 * that render it. Add a project here without changing the grid or detail view.
 */
export type ProjectStatus = 'implemented' | 'in-development' | 'concept';
export type ProjectMockup = 'telegram-shop' | 'risk-radar' | 'booking-bot' | 'ai-support' | 'submanager';

export interface ProjectScreenshot {
  /** Local public path, for example `/projects/shop/orders.png`. */
  src: string;
  alt: Localized<string>;
  caption?: Localized<string>;
  width?: number;
  height?: number;
}

export interface ProjectVerification {
  /** Distinguishes source-reviewed functionality from a product proposal. */
  level: 'source-reviewed' | 'proposed';
  note: Localized<string>;
  confirmed: Localized<string>[];
  proposed?: Localized<string>[];
  /** Internal editorial provenance; it is not presented as a live external link. */
  sourceFiles?: string[];
}

export interface ProjectLinks {
  github?: string;
  live?: string;
}

/** Only explicitly supplied secure URLs are eligible for outbound project actions. */
export function isValidProjectLink(value: string | undefined): value is string {
  if (!value) return false;

  try {
    const url = new URL(value);
    return url.protocol === 'https:';
  } catch {
    return false;
  }
}

export interface Project {
  slug: string;
  name: string;
  category: Localized<string>;
  description: Localized<string>;
  status: ProjectStatus;
  statusLabel: Localized<string>;
  stack: string[];
  problem: Localized<string>;
  functionality: Localized<string>[];
  architecture: Localized<string>;
  mockup?: ProjectMockup;
  screenshots?: ProjectScreenshot[];
  links?: ProjectLinks;
  verification: ProjectVerification;
}

const sourceReviewedTelegram: ProjectVerification = {
  level: 'source-reviewed',
  note: {
    ru: 'Функциональность сверена по исходникам проекта. Реальные платежи и выдача в Telegram здесь не запускались.',
    en: 'Functionality was checked against the project source. Live Telegram payments and delivery were not run here.',
  },
  confirmed: [
    {
      ru: 'Каталог активных цифровых товаров и страницы товаров.',
      en: 'A catalogue of active digital products with product pages.',
    },
    {
      ru: 'Счета Telegram Stars в валюте XTR с проверкой параметров платежа.',
      en: 'Telegram Stars invoices in XTR with payment-parameter validation.',
    },
    {
      ru: 'После successful_payment создаются оплата, покупка и задача выдачи в одной транзакции.',
      en: 'After successful_payment, payment, purchase, and delivery work are created transactionally.',
    },
    {
      ru: 'История покупок и повторная выдача с ограничением частоты.',
      en: 'Purchase history and rate-limited re-delivery.',
    },
    {
      ru: 'Админские сценарии для товаров, заказов, статистики и возврата Stars.',
      en: 'Admin flows for products, orders, statistics, and Stars refunds.',
    },
    {
      ru: 'PostgreSQL и Redis используются для состояния, очередей и ограничений.',
      en: 'PostgreSQL and Redis are used for state, queues, and throttling.',
    },
  ],
  sourceFiles: [
    'telegram-stars-shop/README.md',
    'telegram-stars-shop/app/bot/handlers.py',
    'telegram-stars-shop/app/services/shop.py',
    'telegram-stars-shop/app/database/models.py',
  ],
};

const proposedVerification = (note: Localized<string>): ProjectVerification => ({
  level: 'proposed',
  note,
  confirmed: [],
  proposed: [],
});

export const projects: Project[] = [
  {
    slug: 'telegram-stars-shop',
    name: 'Telegram Stars Shop',
    category: {
      ru: 'Telegram-бот / E-commerce',
      en: 'Telegram bot / E-commerce',
    },
    description: {
      ru: 'Telegram-магазин цифровых товаров с оплатой через Telegram Stars и автоматической выдачей после успешного платежа.',
      en: 'A Telegram shop for digital goods with Telegram Stars payments and delivery after a successful payment.',
    },
    status: 'implemented',
    statusLabel: {
      ru: 'Реализован · исходники проверены',
      en: 'Implemented · source reviewed',
    },
    stack: ['Python', 'aiogram 3', 'Telegram Bot API', 'PostgreSQL', 'Redis', 'Docker'],
    problem: {
      ru: 'Продавцу цифровых продуктов нужен короткий путь от каталога до оплаты и получения товара, без ручной сверки заказов.',
      en: 'A digital-product seller needs a short path from catalogue to payment and delivery, without manually reconciling orders.',
    },
    functionality: [
      { ru: 'Каталог и карточки цифровых товаров', en: 'Product catalogue and product pages' },
      { ru: 'Оплата Telegram Stars (XTR)', en: 'Telegram Stars (XTR) payments' },
      { ru: 'Автоматическая выдача и повторная выдача', en: 'Automatic delivery and re-delivery' },
      { ru: 'История покупок пользователя', en: 'User purchase history' },
      { ru: 'Управление товарами и заказами в админке', en: 'Admin product and order management' },
      { ru: 'Возвраты Stars и обработка событий', en: 'Stars refunds and event handling' },
    ],
    architecture: {
      ru: 'Aiogram принимает обновления, PostgreSQL хранит заказы и снимки товара, а Redis поддерживает FSM и throttling. Выдача вынесена в отдельную очередь worker.',
      en: 'Aiogram receives updates, PostgreSQL stores orders and product snapshots, and Redis handles FSM state and throttling. Delivery runs through a separate worker queue.',
    },
    mockup: 'telegram-shop',
    verification: sourceReviewedTelegram,
  },
  {
    slug: 'risk-radar',
    name: 'Risk Radar',
    category: { ru: 'AI / FinTech', en: 'AI / FinTech' },
    description: {
      ru: 'Экспериментальный AI-помощник для анализа факторов риска снижения стоимости российских акций.',
      en: 'An experimental AI assistant for analysing factors behind potential declines in Russian equities.',
    },
    status: 'in-development',
    statusLabel: { ru: 'В разработке · концепция', en: 'In development · concept' },
    stack: ['Python', 'AI / LLM', 'Financial APIs', 'PostgreSQL', 'SVG'],
    problem: {
      ru: 'Рыночные сигналы и источники часто разбросаны по разным экранам. Идея — собрать контекст риска в одну проверяемую панель.',
      en: 'Market signals and sources are often scattered across screens. The idea is to bring risk context into one auditable panel.',
    },
    functionality: [
      { ru: 'Индекс риска от 0 до 100', en: 'A 0–100 risk index' },
      { ru: 'Горизонт оценки пять торговых дней', en: 'A five-trading-day assessment horizon' },
      { ru: 'Разбор факторов риска', en: 'Risk-factor breakdown' },
      { ru: 'Проверяемые источники информации', en: 'Traceable information sources' },
      { ru: 'Подключение финансовых API', en: 'Financial API connections' },
    ],
    architecture: {
      ru: 'Предполагаемый контур: адаптеры финансовых источников, нормализация данных, слой вычисления сигналов и интерфейс с явными ссылками на источники.',
      en: 'Proposed shape: financial-source adapters, data normalisation, a signal layer, and an interface with explicit source references.',
    },
    mockup: 'risk-radar',
    verification: proposedVerification({
      ru: 'Это концептуальный экран. Значения и график демонстрационные; точность прогнозов не заявляется.',
      en: 'This is a conceptual screen. Values and chart are illustrative; no forecasting accuracy is claimed.',
    }),
  },
  {
    slug: 'booking-bot',
    name: 'Booking Bot',
    category: { ru: 'Автоматизация бизнеса', en: 'Business automation' },
    description: {
      ru: 'Концепция Telegram-бота для онлайн-записи клиентов в барбершопы и салоны красоты.',
      en: 'A Telegram booking-bot concept for barbershops and beauty salons.',
    },
    status: 'concept',
    statusLabel: { ru: 'Концепция', en: 'Concept' },
    stack: ['Python', 'aiogram 3', 'PostgreSQL', 'Telegram Bot API'],
    problem: {
      ru: 'Запись через переписку отнимает время у администратора и усложняет синхронизацию расписания мастеров.',
      en: 'Booking through chat takes time from staff and makes it harder to keep specialist schedules in sync.',
    },
    functionality: [
      { ru: 'Выбор услуги и мастера', en: 'Service and specialist selection' },
      { ru: 'Календарь доступных слотов', en: 'A calendar of available slots' },
      { ru: 'Подтверждения и уведомления', en: 'Confirmations and notifications' },
      { ru: 'Управление расписанием', en: 'Schedule management' },
    ],
    architecture: {
      ru: 'Предполагаемый контур: Telegram-диалог, таблицы услуг и слотов, блокировка выбранного времени и фоновые напоминания.',
      en: 'Proposed shape: a Telegram dialogue, service and slot tables, selected-time locking, and background reminders.',
    },
    mockup: 'booking-bot',
    verification: proposedVerification({
      ru: 'Функциональность и интерфейс предложены как концепция; рабочая реализация не заявляется.',
      en: 'Functionality and interface are presented as a concept; a working implementation is not claimed.',
    }),
  },
  {
    slug: 'ai-support-assistant',
    name: 'AI Support Assistant',
    category: { ru: 'Искусственный интеллект', en: 'Artificial intelligence' },
    description: {
      ru: 'Концепция AI-ассистента для классификации обращений, ответов по базе знаний и передачи сложных вопросов оператору.',
      en: 'An AI-assistant concept for classifying requests, answering from a knowledge base, and handing complex cases to an operator.',
    },
    status: 'concept',
    statusLabel: { ru: 'Концепция', en: 'Concept' },
    stack: ['Python', 'FastAPI', 'LLM', 'PostgreSQL', 'Webhooks'],
    problem: {
      ru: 'Команде поддержки нужен единый рабочий экран, где повторяющиеся вопросы не теряются, а сложные случаи вовремя переходят человеку.',
      en: 'Support teams need one workspace where repeated questions do not get lost and complex cases reach a person in time.',
    },
    functionality: [
      { ru: 'Ответы по базе знаний', en: 'Knowledge-base answers' },
      { ru: 'Классификация обращений', en: 'Request classification' },
      { ru: 'Сбор заявок и контекста', en: 'Request and context capture' },
      { ru: 'Передача оператору', en: 'Operator handoff' },
    ],
    architecture: {
      ru: 'Предполагаемый контур: входящий webhook, классификатор, поиск по базе знаний, журнал диалога и очередь эскалаций.',
      en: 'Proposed shape: an inbound webhook, classifier, knowledge-base retrieval, conversation log, and escalation queue.',
    },
    mockup: 'ai-support',
    verification: proposedVerification({
      ru: 'Это концепция интерфейса и потока поддержки; качество ответов и интеграции требуют отдельной проверки.',
      en: 'This is a support-flow and interface concept; answer quality and integrations require separate validation.',
    }),
  },
  {
    slug: 'submanager',
    name: 'SubManager',
    category: { ru: 'SaaS / Telegram-бот', en: 'SaaS / Telegram bot' },
    description: {
      ru: 'Концепция сервиса управления цифровыми подписками и доступом к закрытому контенту.',
      en: 'A service concept for managing digital subscriptions and access to gated content.',
    },
    status: 'concept',
    statusLabel: { ru: 'Концепция', en: 'Concept' },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Telegram Bot API'],
    problem: {
      ru: 'Создателю закрытого контента нужен понятный контроль подписок, сроков доступа и пользователей в одном месте.',
      en: 'Creators of gated content need a clear view of subscriptions, access windows, and users in one place.',
    },
    functionality: [
      { ru: 'Управление подписками', en: 'Subscription management' },
      { ru: 'Уведомления об окончании доступа', en: 'Access-expiry notifications' },
      { ru: 'История платежей', en: 'Payment history' },
      { ru: 'Управление пользователями', en: 'User management' },
      { ru: 'Административный интерфейс', en: 'Administrative interface' },
    ],
    architecture: {
      ru: 'Предполагаемый контур: бот и web-панель поверх API, хранилище пользователей и платежных событий, планировщик продления и истечения доступа.',
      en: 'Proposed shape: a bot and web panel over an API, user and payment-event storage, plus a scheduler for renewals and access expiry.',
    },
    mockup: 'submanager',
    verification: proposedVerification({
      ru: 'Функциональность обозначена как направление для разработки; рабочая версия не заявляется.',
      en: 'Functionality is outlined as a direction for development; a working version is not claimed.',
    }),
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
