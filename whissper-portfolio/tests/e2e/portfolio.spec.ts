import { expect, test } from '@playwright/test';
import { projects } from '../../src/data/projects';

const routes = [
  '/',
  '/projects',
  '/services',
  '/about',
  '/contact',
  '/privacy',
  ...projects.map(({ slug }) => `/projects/${slug}`),
];
const widths = [320, 375, 430, 768, 1024, 1440, 1920, 2560];
const samples = {
  name: 'Тестовый посетитель',
  contact: 'visitor@example.test',
  description: 'Нужен бот для записи на консультацию.',
};

for (const locale of ['ru', 'en'] as const) {
  for (const route of routes) {
    const path = locale === 'ru' ? route : `/en${route === '/' ? '' : route}`;
    test(`${path} renders without broken links, errors, or horizontal overflow`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (entry) => {
        if (entry.type() === 'error') errors.push(entry.text());
      });
      expect((await page.goto(path))?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('main')).toHaveCount(1);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(scrollWidth, `viewport ${width}px on ${path}`).toBeLessThanOrEqual(width);
      }
      const links = await page
        .locator('a[href]')
        .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href') ?? ''));
      for (const href of links) {
        if (href.startsWith('#')) {
          expect(
            await page.evaluate((id) => document.getElementById(id) !== null, href.slice(1)),
            href,
          ).toBe(true);
        } else if (href.startsWith('/')) {
          const pathname = new URL(href, 'http://localhost').pathname;
          const normalized = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
          expect(routes, href).toContain(normalized);
        }
      }
      expect(errors).toEqual([]);
    });
  }
}

test('keyboard navigation, project links, and language switching', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Перейти к содержимому' })).toBeFocused();
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog', { name: 'Быстрая навигация' });
  await expect(dialog).toBeVisible();
  const search = dialog.getByRole('searchbox');
  await expect(search).toBeFocused();
  await search.fill('Risk Radar');
  await page.keyboard.press('ArrowDown');
  await expect(dialog.getByRole('link', { name: 'Risk Radar' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/projects\/risk-radar$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Risk Radar' })).toBeVisible();
  await page.getByRole('banner').getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/projects\/risk-radar$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('link', { name: /Next project/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Booking Bot' })).toBeVisible();
});

test('mobile navigation and process timeline respond to touch or keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Меню', exact: true });
  await menu.click();
  const nav = page.getByRole('navigation', { name: 'Основная навигация' });
  await expect(nav.getByRole('link', { name: 'Главная' })).toHaveAttribute('aria-current', 'page');
  await nav.getByRole('link', { name: 'Услуги' }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  const testing = page.getByRole('button', { name: '04 Тестирование' });
  await testing.focus();
  await page.keyboard.press('Enter');
  await expect(testing).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText('Проверяю основные сценарии', { exact: false }).first()).toBeVisible();
});

test('estimate transfers to the form, survives language switching, and can be copied without Telegram', async ({
  page,
}) => {
  await page.goto('/services#estimate');
  const calculator = page.getByRole('region', { name: 'Калькулятор проекта' });
  await calculator.getByRole('combobox', { name: 'Тип проекта' }).selectOption('web');
  await calculator.getByRole('combobox', { name: 'Срочность' }).selectOption('rush');
  await calculator.getByText('Админ-панель', { exact: true }).click();
  await calculator.getByRole('slider').press('End');
  await expect(calculator.getByRole('slider')).toHaveValue('12');
  await calculator.getByRole('link', { name: 'Отправить расчёт' }).click();
  await expect(page.getByText(/Расчёт прикреплён/)).toBeVisible();
  await expect(page.getByRole('combobox', { name: /Тип проекта/ })).toHaveValue('web');
  await page.getByRole('banner').getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(
    /\/en\/contact\?estimate=1&type=web&features=12&urgency=rush&admin=1(?:#estimate)?$/,
  );
  await expect(page.getByText(/Estimate attached/)).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Rough budget' })).not.toHaveValue('');
  const send = page.getByRole('button', { name: 'Send request' });
  await send.click();
  await expect(page.getByText('Enter your name (at least 2 characters).')).toBeVisible();
  await expect(page.getByRole('textbox', { name: /^Name/ })).toBeFocused();
  await page.getByRole('textbox', { name: /^Name/ }).fill(samples.name);
  await page.getByRole('textbox', { name: /Telegram or email/ }).fill(samples.contact);
  await page.getByRole('textbox', { name: /Project description/ }).fill(samples.description);
  await page.getByRole('checkbox', { name: /I agree/ }).check();
  const response = page.waitForResponse(
    (response) => response.url().endsWith('/api/contact') && response.request().method() === 'POST',
  );
  await send.click();
  expect((await response).status()).toBe(503);
  await expect(
    page.getByText('Telegram delivery is not configured. Your request was not sent.'),
  ).toBeVisible();
  await expect(page.getByText(/Request sent\./)).toHaveCount(0);
  await expect(page.getByRole('textbox', { name: 'Text for manual delivery' })).toHaveValue(
    /Number of features: 12[\s\S]*Admin panel/,
  );
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy request' }).click();
  await expect(page.getByRole('button', { name: 'Copied', exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(samples.description);
});

test('the success state waits for the server response', async ({ page }) => {
  let acknowledge!: () => void;
  const pending = new Promise<void>((resolve) => {
    acknowledge = resolve;
  });
  await page.route('**/api/contact', async (route) => {
    await pending;
    await route.fulfill({ json: { ok: true }, status: 200 });
  });
  await page.goto('/contact?type=telegram');
  await page.getByRole('textbox', { name: /^Имя/ }).fill(samples.name);
  await page.getByRole('textbox', { name: /Telegram или email/ }).fill(samples.contact);
  await page.getByRole('textbox', { name: /Описание задачи/ }).fill(samples.description);
  await page.getByRole('checkbox', { name: /Я согласен/ }).check();
  await page.getByRole('button', { name: 'Отправить заявку' }).click();
  try {
    await expect(page.getByRole('button', { name: 'Отправляю…' })).toBeDisabled();
    await expect(page.getByText('Заявка отправлена.', { exact: false })).toHaveCount(0);
  } finally {
    acknowledge();
  }
  await expect(page.getByText('Заявка отправлена.', { exact: false })).toBeVisible();
  await expect(page.getByRole('textbox', { name: /^Имя/ })).toHaveValue('');
});

for (const missing of ['/missing', '/projects/missing', '/en/missing', '/en/projects/missing']) {
  test(`${missing} returns a localized 404`, async ({ page }) => {
    expect((await page.goto(missing))?.status()).toBe(404);
    const en = missing.startsWith('/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', en ? 'en' : 'ru');
    await expect(
      page.getByRole('heading', { level: 1, name: en ? 'Page not found.' : 'Страница не найдена.' }),
    ).toBeVisible();
  });
}

test('public metadata endpoints return the expected formats', async ({ request }) => {
  const [robots, sitemap, icon, image] = await Promise.all(
    ['/robots.txt', '/sitemap.xml', '/icon.svg', '/og'].map((path) => request.get(path)),
  );
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain('User-Agent: *');
  expect(sitemap.headers()['content-type']).toContain('application/xml');
  expect(icon.headers()['content-type']).toContain('image/svg+xml');
  expect(image.headers()['content-type']).toContain('image/png');
  expect((await image.body()).byteLength).toBeGreaterThan(2000);
});
