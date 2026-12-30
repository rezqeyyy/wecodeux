import type { CSSProperties } from 'react';
import { orderStages, type OrderStage } from '@/domain/order';

const stageText: Record<OrderStage, { title: string; text: string }> = {
  checking: { title: 'Checking', text: 'We read your order and confirm the details with you.' },
  payment: { title: 'Payment', text: 'You pay the deposit, and we approve it.' },
  building: { title: 'In progress', text: 'We build your website and send you a private link to try.' },
  done: { title: 'Done', text: 'Your website is finished.' },
};

export function StageList({ current }: { current: OrderStage }) {
  const position = orderStages.indexOf(current);
  const isDone = (index: number) => index < position || current === 'done';
  return (
    <ol className="stages">
      {orderStages.map((stage, index) => {
        const state = isDone(index) ? 'done' : index === position ? 'now' : 'later';
        return (
          <li
            key={stage}
            className={`is-${state}`}
            aria-current={index === position ? 'step' : undefined}
            style={{ '--n': index + 1 } as CSSProperties}
          >
            <h3>{stageText[stage].title}</h3>
            <p>{stageText[stage].text}</p>
            <span className="state">
              {state === 'done' ? 'Finished' : state === 'now' ? 'You are here' : 'Later'}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
