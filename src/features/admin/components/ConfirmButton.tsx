'use client';
import type { ReactNode } from 'react';

export function ConfirmButton({ ask, children }: { ask: string; children: ReactNode }) {
  return (
    <button
      className="plain bad"
      onClick={(e) => {
        if (!confirm(ask)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
