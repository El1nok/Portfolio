'use client';

import type { PointerEvent, ReactNode } from 'react';

export function PointerField({ children, className }: { children: ReactNode; className: string }) {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const field = event.currentTarget;
    const bounds = field.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    field.style.setProperty('--shift-x', `${x * 19}px`);
    field.style.setProperty('--shift-y', `${y * 17}px`);
    field.style.setProperty('--roll', `${x * 4}deg`);
  }
  return (
    <div
      className={className}
      onPointerMove={move}
      onPointerLeave={(event) => {
        for (const property of ['--shift-x', '--shift-y', '--roll'])
          event.currentTarget.style.removeProperty(property);
      }}
    >
      {children}
    </div>
  );
}
