import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/routes';
import '@/app/fonts.css';
import '@/app/globals.css';

export function HtmlDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
