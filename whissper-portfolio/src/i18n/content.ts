import type { Localized } from './routes';

export const common = {
  ru: {
    skip: 'Перейти к содержимому',
    discuss: 'Обсудить проект',
    menu: 'Меню',
    close: 'Закрыть',
    navigation: 'Основная навигация',
    language: 'Язык сайта',
    search: 'Быстрая навигация',
    privacy: 'Конфиденциальность',
    top: 'Наверх',
    available: 'Открыт к проектам',
    unavailable: 'Пока не беру проекты',
    availableLong: 'Доступен для новых проектов',
    unavailableLong: 'Сейчас не принимаю новые проекты',
  },
  en: {
    skip: 'Skip to content',
    discuss: 'Discuss a project',
    menu: 'Menu',
    close: 'Close',
    navigation: 'Main navigation',
    language: 'Site language',
    search: 'Quick navigation',
    privacy: 'Privacy',
    top: 'Back to top',
    available: 'Available for work',
    unavailable: 'Not taking work',
    availableLong: 'Available for new projects',
    unavailableLong: 'Not accepting new projects right now',
  },
};

export const pages = {
  home: {
    ru: {
      title: 'Независимый разработчик',
      description:
        'Портфолио независимого разработчика: Telegram-боты, веб-сервисы, Python и AI-автоматизация.',
    },
    en: {
      title: 'Independent developer',
      description:
        'Independent developer portfolio: Telegram bots, web services, Python, and AI automation.',
    },
  },
  projects: {
    ru: {
      title: 'Проекты',
      description:
        'Личные проекты и концепции: от магазина в Telegram до интерфейса анализа финансовых рисков.',
    },
    en: {
      title: 'Projects',
      description:
        'Personal work and concepts, from a Telegram storefront to a financial risk dashboard.',
    },
  },
  services: {
    ru: {
      title: 'Услуги',
      description:
        'Разработка ботов, веб-приложений и автоматизаций. Выберите услугу или рассчитайте предварительный бюджет.',
    },
    en: {
      title: 'Services',
      description:
        'Bots, web applications, and workflow automation. Explore services or put together a preliminary estimate.',
    },
  },
  about: {
    ru: {
      title: 'Обо мне',
      description:
        'Подход к работе, технологический стек и направления развития независимого разработчика WHISSPER.',
    },
    en: {
      title: 'About',
      description: 'How WHISSPER works, the tools behind the projects, and what I’m exploring next.',
    },
  },
  contact: {
    ru: {
      title: 'Контакты',
      description:
        'Расскажите о задаче, примерном бюджете и сроках, чтобы обсудить проект напрямую с разработчиком.',
    },
    en: {
      title: 'Contact',
      description: 'Share your project, rough budget, and timing to talk directly with the developer.',
    },
  },
  privacy: {
    ru: {
      title: 'Политика конфиденциальности',
      description: 'Как WHISSPER обрабатывает данные контактной формы и защищает её от спама.',
    },
    en: {
      title: 'Privacy policy',
      description: 'How WHISSPER processes contact requests and protects the contact form from spam.',
    },
  },
} satisfies Record<string, Localized<{ title: string; description: string }>>;

export const steps = [
  {
    title: { ru: 'Обсуждение', en: 'Discovery' },
    text: {
      ru: 'Выясняем, какую задачу должен решить продукт, для кого он нужен и как поймём, что всё работает.',
      en: 'We clarify the outcome, who the product is for, and how we’ll know it works.',
    },
  },
  {
    title: { ru: 'Планирование', en: 'Planning' },
    text: {
      ru: 'Определяем функции первой версии, фиксируем сроки и стоимость. Отдельно проговариваем, что можно отложить.',
      en: 'We agree on the first release, set a timeline and budget, and decide what can wait.',
    },
  },
  {
    title: { ru: 'Разработка', en: 'Development' },
    text: {
      ru: 'Собираю проект поэтапно и показываю промежуточные результаты, чтобы правки не откладывались до запуска.',
      en: 'I build in stages and show work in progress, so feedback doesn’t have to wait until launch.',
    },
  },
  {
    title: { ru: 'Тестирование', en: 'Testing' },
    text: {
      ru: 'Проверяю основные сценарии и обработку ошибок, исправляю найденные проблемы.',
      en: 'I check the main user flows and failure states, then fix what the tests uncover.',
    },
  },
  {
    title: { ru: 'Запуск', en: 'Launch' },
    text: {
      ru: 'Передаю проект и инструкции. Если договорились о размещении, помогаю запустить его на сервере.',
      en: 'I hand over the project with instructions and help deploy it if hosting is part of the scope.',
    },
  },
] as const;
