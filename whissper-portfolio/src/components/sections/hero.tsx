import { ArrowDownRight, ArrowRight, ArrowUpRight, MoveDown } from 'lucide-react';
import Link from 'next/link';
import { PointerField } from '@/components/animations/pointer-field';
import { makeSignalMesh } from '@/components/animations/signal-mesh';
import { Availability } from '@/components/ui/availability';
import { site } from '@/config/site';
import { localeHref, type Locale } from '@/i18n/routes';
import styles from './hero.module.css';

const mesh = makeSignalMesh();
const particles = Array.from({ length: 28 }, (_, index) => ({
  x: 43 + ((index * 113) % 432),
  y: 35 + ((index * 67) % 358),
  r: index % 4 === 0 ? 1.65 : 0.7,
}));
const bandColors = ['#344b27', '#5a793a', '#7ea951', '#acd879', '#d2fb9c'];

function Signal({ locale }: { locale: Locale }) {
  const ru = locale === 'ru';
  return (
    <PointerField className={styles.board}>
      <div className={styles.boardTop} aria-hidden="true">
        <span>
          <span className={styles.cross}>+</span> {ru ? 'ПОЛЕ СИГНАЛА' : 'SIGNAL FIELD'}
        </span>
        <span>FIG. 01</span>
      </div>
      <svg viewBox="0 0 520 440" aria-hidden="true" className={styles.svg}>
        <g fill="none" stroke="#94a88a" strokeOpacity=".23" strokeWidth=".65">
          <path d="M35 220H485M260 34V407" strokeDasharray="3 6" />
          <ellipse cx="260" cy="219" rx="199" ry="177" />
          <ellipse cx="260" cy="219" rx="156" ry="139" strokeDasharray="2 7" />
          <path d="M36 72v-14h14m420 0h14v14m0 293v14h-14m-420 0H36v-14" />
          {Array.from({ length: 17 }, (_, i) => (
            <path key={i} d={`M${68 + i * 24} 217v6M257 ${51 + i * 21}h6`} />
          ))}
          <path d="M62 105 170 191m207 95 76 41M92 310l69-48M353 127l66-42" />
        </g>
        <g fill="#a3bc8d">
          {particles.map(({ x, y, r }, index) => (
            <circle
              className={styles.particle}
              key={index}
              cx={x}
              cy={y}
              r={r}
              style={{ animationDelay: `${-index * 0.37}s` }}
            />
          ))}
        </g>
        <g className={styles.mesh} fill="none" strokeWidth=".75">
          {mesh.map(({ rails, rings }, index) => (
            <g stroke={bandColors[index]} key={index}>
              <path d={rails} opacity={0.88} />
              <path d={rings} opacity={0.63} className={styles.rings} />
            </g>
          ))}
        </g>
      </svg>
      <div className={styles.boardBottom} aria-hidden="true">
        <span>
          <ArrowUpRight size={13} /> X / Y / Z
        </span>
        <span>SVG / {ru ? 'ПРОЕКЦИЯ' : 'PROJECTION'}</span>
      </div>
    </PointerField>
  );
}

export function Hero({ locale }: { locale: Locale }) {
  const ru = locale === 'ru';
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`shell ${styles.layout}`}>
        <div className={styles.copy}>
          <div className={styles.kicker}>
            <span className="eyebrow">{ru ? 'Независимый разработчик' : 'Independent developer'}</span>
            <span aria-hidden="true" className={styles.slash}>
              /
            </span>
            <Availability locale={locale} compact />
          </div>
          <h1 className={styles.title} id="hero-title">
            {ru ? 'Создаю цифровые продукты,' : 'Building digital products'}{' '}
            <em>{ru ? 'которые работают.' : 'that make a difference.'}</em>
          </h1>
          <p className={styles.description}>{site.description[locale]}</p>
          <div className={`button-row ${styles.actions}`}>
            <Link href={localeHref(locale, '/projects')} className="button button--primary">
              {ru ? 'Смотреть проекты' : 'View projects'} <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href={localeHref(locale, '/contact')} className="button button--secondary">
              {ru ? 'Обсудить задачу' : 'Discuss a project'} <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <Signal locale={locale} />
      </div>
      <div className={`shell ${styles.ruler}`}>
        <a href="#selected-work" className="eyebrow">
          <MoveDown size={14} aria-hidden="true" /> {ru ? 'Избранные проекты' : 'Selected work'}
        </a>
        <span className="eyebrow" aria-hidden="true">
          <ArrowDownRight size={13} /> 01 — {ru ? 'ПОРТФОЛИО' : 'PORTFOLIO'}
        </span>
      </div>
    </section>
  );
}
