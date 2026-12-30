import { maxPages } from '@/domain/catalog';

type Props = { count: number; cost: string; onChange: (count: number) => void };

export function PageCounter({ count, cost, onChange }: Props) {
  return (
    <div className="row step">
      <span />
      <strong>Extra pages</strong>
      <span className="cost">{cost} each</span>
      <span className="d">For more services, branches or articles.</span>
      <div className="count">
        <button
          type="button"
          aria-label="One page fewer"
          disabled={count === 0}
          onClick={() => onChange(count - 1)}
        >
          −
        </button>
        <output>{count}</output>
        <button
          type="button"
          aria-label="One page more"
          disabled={count >= maxPages}
          onClick={() => onChange(count + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
