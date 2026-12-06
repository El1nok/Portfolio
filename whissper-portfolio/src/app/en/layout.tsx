import type { ReactNode } from 'react';
import { HtmlDocument } from '@/components/layout/html-document';
import { SiteFrame } from '@/components/layout/site-frame';

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <HtmlDocument locale="en">
      <SiteFrame locale="en">{children}</SiteFrame>
    </HtmlDocument>
  );
}
