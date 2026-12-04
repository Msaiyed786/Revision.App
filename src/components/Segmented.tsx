export type Tone = 'emerald' | 'gold' | 'ink';

interface Props<T extends string> {
  value: T;
  options: { value: T; label: string; tone?: Tone; badge?: string }[];
  onChange: (v: T) => void;
  label: string;
}

/** Tab control with a sliding indicator; each option may carry its own tone. */
export default function Segmented<T extends string>({ value, options, onChange, label }: Props<T>) {
  const idx = Math.max(0, options.findIndex((o) => o.value === value));
  const tone = options[idx]?.tone ?? 'emerald';
  return (
    <div className="seg" role="tablist" aria-label={label} style={{ ['--n' as string]: options.length }}>
      <span className={'seg-ind tone-' + tone} style={{ transform: `translateX(${idx * 100}%)` }} aria-hidden="true" />
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={value === o.value}
          className={'seg-btn' + (value === o.value ? ' on' : '')}
          onClick={() => onChange(o.value)}
        >
          {o.label}
          {o.badge && <span className="seg-badge">{o.badge}</span>}
        </button>
      ))}
    </div>
  );
}
