import { useState } from 'react';
import { MAX_CODE_LENGTH } from '@/domain/code';
import type { OrderState } from '../use-order';

export function RedeemField({ order }: { order: OrderState }) {
  const [text, setText] = useState('');
  const { code, codeError, checking } = order;
  const submit = () => {
    if (text.trim() && !checking) order.redeem(text);
  };

  if (code) {
    return (
      <p className="msg good">
        Code {code.code} is on.{' '}
        <button
          type="button"
          className="link"
          onClick={() => {
            order.removeCode();
            setText('');
          }}
        >
          Remove
        </button>
      </p>
    );
  }

  return (
    <>
      <div className="redeem">
        <label className="f" htmlFor="code">
          Redeem code
          <input
            id="code"
            value={text}
            maxLength={MAX_CODE_LENGTH}
            autoComplete="off"
            onChange={(e) => {
              setText(e.target.value);
              order.clearCodeError();
            }}
            onKeyDown={(e) => {
              if (e.key !== 'Enter') return;
              e.preventDefault(); // Enter here means "use the code", not "send the order"
              submit();
            }}
          />
        </label>
        <button type="button" className="btn outline" disabled={checking || !text.trim()} onClick={submit}>
          {checking ? 'Checking' : 'Use code'}
        </button>
      </div>
      <p className="msg bad" role="status">
        {codeError}
      </p>
    </>
  );
}
