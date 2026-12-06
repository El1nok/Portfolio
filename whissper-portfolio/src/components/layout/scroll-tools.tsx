'use client';

import { ArrowUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { common } from '@/i18n/content';
import type { Locale } from '@/i18n/routes';
import styles from './layout.module.css';

export function ScrollTools({ locale }: { locale: Locale }) {
  const progress = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      const percent = limit > 0 ? Math.min(1, Math.max(0, window.scrollY / limit)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${percent})`;
      setVisible(window.scrollY > 560);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      resize.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <div className={styles.progress} ref={progress} aria-hidden="true" />
      <button
        className={`${styles.iconButton} ${styles.backTop}`}
        type="button"
        hidden={!visible}
        aria-label={common[locale].top}
        onClick={() => {
          document.getElementById('content')?.focus({ preventScroll: true });
          window.scrollTo({
            top: 0,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          });
        }}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </button>
    </>
  );
}
