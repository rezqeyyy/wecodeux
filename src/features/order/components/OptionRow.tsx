type Props = {
  type: 'radio' | 'checkbox';
  name?: string;
  title: string;
  text: string;
  cost: string;
  checked: boolean;
  included?: boolean;
  onChange: (checked: boolean) => void;
};

/** One line in the order form: a pixel switch, a name, a price and a short explanation. */
export function OptionRow({ type, name, title, text, cost, checked, included = false, onChange }: Props) {
  return (
    <label className={included ? 'row inc' : 'row'}>
      <input
        type={type}
        name={name}
        checked={checked}
        disabled={included}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="px" />
      <strong>{title}</strong>
      <span className="cost">{cost}</span>
      <span className="d">{text}</span>
    </label>
  );
}
