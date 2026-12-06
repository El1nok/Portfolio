import type { Metadata } from 'next';
import { HtmlDocument } from '@/components/layout/html-document';
import { MissingPage } from '@/components/pages/missing-page';

export const metadata: Metadata = {
  title: 'Страница не найдена · WHISSPER',
  robots: { index: false, follow: false },
  icons: { icon: '/icon.svg' },
};

export default function GlobalNotFound() {
  return (
    <HtmlDocument locale="ru">
      <main>
        <MissingPage locale="ru" />
      </main>
    </HtmlDocument>
  );
}
