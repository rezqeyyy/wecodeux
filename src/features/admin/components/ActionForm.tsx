'use client';
import { startTransition, useActionState, useEffect, useRef, type ReactNode } from 'react';
import type { FormMessage } from '../form';

/** Form that shows the answer of its server action and keeps what was typed when something is wrong. */
export function ActionForm({
  action,
  button,
  clear,
  quiet,
  children,
}: {
  action: (m: FormMessage, f: FormData) => Promise<FormMessage>;
  button: string;
  /** Empties the form after a successful save. */
  clear?: boolean;
  /** Draws the button as a plain link. */
  quiet?: boolean;
  children: ReactNode;
}) {
  const [msg, run, busy] = useActionState(action, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (msg?.ok && clear) ref.current?.reset();
  }, [msg, clear]);
  return (
    <form
      ref={ref}
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        startTransition(() => run(f));
      }}
    >
      {children}
      <button className={quiet ? 'plain' : 'btn'} disabled={busy}>
        {button}
      </button>
      <p className={'msg ' + (msg?.ok ? 'good' : 'bad')} role="status" style={{ marginBottom: 0 }}>
        {msg?.text}
      </p>
    </form>
  );
}
