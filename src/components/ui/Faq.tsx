import type { FaqItem } from '@/content/faq';

/** Questions that fold open. With `openFirst`, the first answer is already visible. */
export function Faq({ items, openFirst = false }: { items: FaqItem[]; openFirst?: boolean }) {
  return items.map(([question, answer], index) => (
    <details key={question} open={openFirst && index === 0}>
      <summary>{question}</summary>
      <p>{answer}</p>
    </details>
  ));
}
