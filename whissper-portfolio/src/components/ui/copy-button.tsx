'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import type { Locale } from '@/i18n/routes';

export function CopyButton({ value, locale, label }: { value: string; locale: Locale; label: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const ru = locale === 'ru';
  const copied = status === 'copied';

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button type="button" className="button button--secondary" onClick={copy}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        {copied ? (ru ? 'Скопировано' : 'Copied') : label}
      </button>
      <span className={status === 'error' ? 'muted text-sm' : 'sr-only'} role="status">
        {status === 'error'
          ? ru
            ? 'Не удалось скопировать. Выделите текст и скопируйте вручную.'
            : 'Couldn’t copy. Select the text and copy it manually.'
          : copied
            ? ru
              ? 'Скопировано в буфер обмена.'
              : 'Copied to the clipboard.'
            : ''}
      </span>
    </span>
  );
}
