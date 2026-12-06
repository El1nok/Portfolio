import { site } from '@/config/site';
import { common } from '@/i18n/content';
import type { Locale } from '@/i18n/routes';

export function Availability({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const text = common[locale];
  return (
    <span className="eyebrow status" data-available={site.available}>
      <span className="status-dot" aria-hidden="true" />
      {site.available
        ? compact
          ? text.available
          : text.availableLong
        : compact
          ? text.unavailable
          : text.unavailableLong}
    </span>
  );
}
