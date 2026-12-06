import type { ReactNode } from 'react';
import { HtmlDocument } from '@/components/layout/html-document';
import { SiteFrame } from '@/components/layout/site-frame';

export default function RussianLayout({ children }: { children: ReactNode }) {
  return (
    <HtmlDocument locale="ru">
      <SiteFrame locale="ru">{children}</SiteFrame>
    </HtmlDocument>
  );
}
