import { ImageResponse } from 'next/og';
import { site } from '@/config/site';

export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 68,
        background: '#09090b',
        color: '#f4f4f5',
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', fontSize: 24, letterSpacing: 4, color: '#c6f47b' }}>
        INDEPENDENT DEVELOPER / PORTFOLIO
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', zIndex: 1 }}>
        <div style={{ display: 'flex', fontSize: 116, fontWeight: 700, letterSpacing: -8 }}>
          {site.alias}
          <span style={{ color: '#c6f47b' }}>.</span>
        </div>
        <div style={{ fontSize: 31, color: '#a1a1ab' }}>
          Telegram bots · Web services · AI automation
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          borderTop: '1px solid #525b48',
          paddingTop: 16,
          color: '#a1a1ab',
          fontSize: 19,
          letterSpacing: 2,
        }}
      >
        DESIGN / CODE / AUTOMATION
      </div>
      {Array.from({ length: 10 }, (_, n) => (
        <div
          key={n}
          style={{
            position: 'absolute',
            top: 122 + n * 9,
            right: 68 + n * 9,
            display: 'flex',
            border: '1px solid #526c38',
            width: 365 - n * 18,
            height: 365 - n * 18,
            transform: `rotate(${n * 8 + 9}deg)`,
            borderRadius: 16,
          }}
        />
      ))}
    </div>,
    { width: 1200, height: 630 },
  );
}
