import { useState, type ReactNode } from 'react';

/* Small, mobile-first form controls for the Admin Studio. 16px inputs (no iOS zoom), 44px targets. */

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint && <small className="field-hint">{hint}</small>}
    </label>
  );
}

export function TextInput({
  label,
  value,
  onChange,
  hint,
  arabic,
  type = 'text',
  placeholder,
}: {
  label: string;
  value: string | undefined;
  onChange: (v: string) => void;
  hint?: string;
  arabic?: boolean;
  type?: string;
  placeholder?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <input
        type={type}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        dir={arabic ? 'rtl' : undefined}
        lang={arabic ? 'ar' : undefined}
        className={arabic ? 'ar-input' : undefined}
      />
    </Field>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  hint,
  arabic,
  rows = 4,
  placeholder,
}: {
  label: string;
  value: string | undefined;
  onChange: (v: string) => void;
  hint?: string;
  arabic?: boolean;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <textarea
        value={value ?? ''}
        rows={rows}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        dir={arabic ? 'rtl' : undefined}
        lang={arabic ? 'ar' : undefined}
        className={arabic ? 'ar-input' : undefined}
      />
    </Field>
  );
}

/** string[] edited as one item per line. Keeps the raw text while typing so blank lines don't vanish mid-edit. */
export function LinesInput({
  label,
  value,
  onChange,
  hint = 'One item per line',
  rows = 4,
}: {
  label: string;
  value: string[] | undefined;
  onChange: (v: string[]) => void;
  hint?: string;
  rows?: number;
}) {
  // Raw text is kept while typing; the editor remounts this field when the entry is replaced.
  const [raw, setRaw] = useState((value ?? []).join('\n'));
  return (
    <Field label={label} hint={hint}>
      <textarea
        value={raw}
        rows={rows}
        onChange={(e) => {
          setRaw(e.target.value);
          onChange(e.target.value.split('\n').map((l) => l.trim()).filter(Boolean));
        }}
      />
    </Field>
  );
}

export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <Field label={label}>
      <select value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

/** Collapsible editor section. */
export function Group({ title, count, open, children }: { title: string; count?: number; open?: boolean; children: ReactNode }) {
  return (
    <details className="egroup" open={open}>
      <summary>
        <span>{title}</span>
        {count !== undefined && <span className="egroup-n">{count}</span>}
      </summary>
      <div className="egroup-body">{children}</div>
    </details>
  );
}

/** A removable, reorderable card inside a list editor. */
export function ItemCard({
  title,
  onRemove,
  onUp,
  onDown,
  children,
}: {
  title: string;
  onRemove: () => void;
  onUp?: () => void;
  onDown?: () => void;
  children: ReactNode;
}) {
  return (
    <div className="icard">
      <div className="icard-head">
        <span className="icard-title">{title}</span>
        <span className="icard-tools">
          {onUp && <button type="button" onClick={onUp} aria-label="Move up">↑</button>}
          {onDown && <button type="button" onClick={onDown} aria-label="Move down">↓</button>}
          <button type="button" onClick={onRemove} aria-label="Remove" className="icard-x">×</button>
        </span>
      </div>
      {children}
    </div>
  );
}

export function AddButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" className="add-btn" onClick={onClick}>
      <span aria-hidden="true">+</span> {children}
    </button>
  );
}

/* list helpers */
export const setAt = <T,>(arr: T[], i: number, v: T) => arr.map((x, k) => (k === i ? v : x));
export const removeAt = <T,>(arr: T[], i: number) => arr.filter((_, k) => k !== i);
export const move = <T,>(arr: T[], i: number, d: -1 | 1) => {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const a = arr.slice();
  [a[i], a[j]] = [a[j], a[i]];
  return a;
};
export function nextId(prefix: string, used: string[]): string {
  let n = 1;
  while (used.includes(prefix + n)) n++;
  return prefix + n;
}
export function nextLetter(used: string[]): string {
  for (const c of 'abcdefghijklmnopqrstuvwxyz') if (!used.includes(c)) return c;
  return 'z' + used.length;
}

/**
 * Key terms for the keyword filter: removable pills, a box that adds on Enter or comma,
 * and one-tap suggestions from terms already used in this book (same spelling = same filter).
 */
export function KeywordsInput({
  value,
  onChange,
  suggestions,
}: {
  value: string[] | undefined;
  onChange: (v: string[] | undefined) => void;
  suggestions: string[];
}) {
  const list = value ?? [];
  const [draft, setDraft] = useState('');
  const set = (next: string[]) => onChange(next.length ? next : undefined);
  const add = (raw: string) => {
    const parts = raw
      .split(/[,\n]/)
      .map((k) => k.replace(/\s+/g, ' ').trim())
      .filter((k) => k && !list.includes(k));
    if (parts.length) set([...list, ...new Set(parts)]);
    setDraft('');
  };
  const unused = suggestions.filter((k) => !list.includes(k));
  return (
    <div className="field">
      <span>Keywords</span>
      {list.length > 0 && (
        <div className="kw-edit">
          {list.map((k) => (
            <span key={k} className="kw-pill on">
              {k}
              <button type="button" className="kw-x" aria-label={`Remove ${k}`} onClick={() => set(list.filter((x) => x !== k))}>
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      <input
        value={draft}
        placeholder="e.g. Kafāʾah (كفاءة)"
        aria-label="Add a keyword"
        onChange={(e) => {
          const v = e.target.value;
          if (/[,\n]/.test(v)) add(v);
          else setDraft(v);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            add(draft);
          }
        }}
        onBlur={() => draft.trim() && add(draft)}
      />
      <small className="field-hint">Press Enter or type a comma to add. Write “Term (Arabic)” to show both.</small>
      {unused.length > 0 && (
        <div className="kw-edit kw-suggest">
          <small className="field-hint">Used in this book — tap to add:</small>
          {unused.map((k) => (
            <button key={k} type="button" className="kw-pill" onClick={() => set([...list, k])}>
              + {k}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
