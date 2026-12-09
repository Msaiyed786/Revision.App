import { useMemo, useState } from 'react';
import {
  PROMPT_LABELS,
  type Entry,
  type EntryContent,
  type ExamPrompt,
  type ExamPromptKind,
  type Kitab,
  type MadhhabRuling,
  type NoteSection,
  type TranslationRound,
} from '../../data/schema';
import { entryContent, useContent } from '../../state/content';
import { collectKeywords } from '../../lib/keywords';
import {
  AddButton,
  Group,
  ItemCard,
  KeywordsInput,
  LinesInput,
  Select,
  TextArea,
  TextInput,
  move,
  nextId,
  nextLetter,
  removeAt,
  setAt,
} from './fields';

/* ---------------- validation ---------------- */

export function validateEntry(e: Entry): string[] {
  const errs: string[] = [];
  if (!e.title.trim()) errs.push('Title is required.');
  if (!Number.isFinite(e.position) || e.position < 1) errs.push('Number must be 1 or more.');
  e.examPaper.forEach((p, i) => {
    const q = `Exam Q${i + 1}`;
    if (!p.prompt.trim()) errs.push(`${q}: question text is empty.`);
    if (!p.criteria.length) errs.push(`${q}: add at least one marking point.`);
    p.criteria.forEach((c, j) => {
      if (!c.text.trim()) errs.push(`${q}: marking point ${j + 1} is empty.`);
      if (!(c.marks > 0)) errs.push(`${q}: marking point ${j + 1} needs marks above 0.`);
    });
  });
  e.translationRounds.forEach((r, i) => {
    const q = `Round ${i + 1}`;
    if (r.chunks.length < 2) errs.push(`${q}: needs at least 2 phrases.`);
    if (r.chunks.some((c) => !c.arabic.trim() || !c.english.trim())) errs.push(`${q}: every phrase needs Arabic and English.`);
    const ids = r.chunks.map((c) => c.id).sort().join();
    if (r.englishOrder.slice().sort().join() !== ids) errs.push(`${q}: English order must use each phrase exactly once.`);
    if (r.decoys.some((d) => !d.trim())) errs.push(`${q}: both decoys are needed.`);
  });
  return errs;
}

/* ---------------- sub-editors ---------------- */

function SectionsEditor({ value, onChange, label }: { value: NoteSection[]; onChange: (v: NoteSection[]) => void; label: string }) {
  return (
    <>
      {value.map((s, i) => (
        <ItemCard
          key={i}
          title={s.heading || `${label} ${i + 1}`}
          onRemove={() => onChange(removeAt(value, i))}
          onUp={i > 0 ? () => onChange(move(value, i, -1)) : undefined}
          onDown={i < value.length - 1 ? () => onChange(move(value, i, 1)) : undefined}
        >
          <TextInput label="Heading" value={s.heading} onChange={(v) => onChange(setAt(value, i, { ...s, heading: v }))} />
          <LinesInput label="Points" value={s.points} onChange={(v) => onChange(setAt(value, i, { ...s, points: v }))} rows={5} />
        </ItemCard>
      ))}
      <AddButton onClick={() => onChange([...value, { heading: '', points: [] }])}>Add {label.toLowerCase()}</AddButton>
    </>
  );
}

function RulingEditor({ value, onChange }: { value: MadhhabRuling; onChange: (v: MadhhabRuling) => void }) {
  return (
    <>
      <TextArea label="Summary (one line, shown first)" value={value.summary} onChange={(v) => onChange({ ...value, summary: v })} rows={2} />
      <TextArea label="Reading of the text (optional)" value={value.reading} onChange={(v) => onChange({ ...value, reading: v || undefined })} rows={3} />
      <LinesInput label="Rulings" value={value.rulings} onChange={(v) => onChange({ ...value, rulings: v })} />
      <LinesInput label="References to cite (optional)" value={value.references} onChange={(v) => onChange({ ...value, references: v.length ? v : undefined })} rows={2} />
    </>
  );
}

const EMPTY_RULING: MadhhabRuling = { summary: '', rulings: [] };

const KIND_OPTIONS = (Object.keys(PROMPT_LABELS) as ExamPromptKind[]).map((k) => ({ value: k, label: PROMPT_LABELS[k] }));

function ExamEditor({ value, onChange }: { value: ExamPrompt[]; onChange: (v: ExamPrompt[]) => void }) {
  return (
    <>
      {value.map((p, i) => {
        const marks = p.criteria.reduce((n, c) => n + (c.marks || 0), 0);
        const set = (patch: Partial<ExamPrompt>) => onChange(setAt(value, i, { ...p, ...patch }));
        return (
          <ItemCard
            key={p.id}
            title={`Q${i + 1} · ${p.label || PROMPT_LABELS[p.kind]} · ${marks} mark${marks === 1 ? '' : 's'}`}
            onRemove={() => onChange(removeAt(value, i))}
            onUp={i > 0 ? () => onChange(move(value, i, -1)) : undefined}
            onDown={i < value.length - 1 ? () => onChange(move(value, i, 1)) : undefined}
          >
            <Select<ExamPromptKind> label="Type" value={p.kind} options={KIND_OPTIONS} onChange={(v) => set({ kind: v })} />
            {p.kind === 'custom' && <TextInput label="Label" value={p.label} onChange={(v) => set({ label: v || undefined })} />}
            <TextArea label="Question as on the paper" value={p.prompt} onChange={(v) => set({ prompt: v })} rows={3} />
            <LinesInput label="Model answer" value={p.modelAnswer} onChange={(v) => set({ modelAnswer: v })} hint="One paragraph per line" rows={4} />
            <p className="sub-label">Marking checklist</p>
            {p.criteria.map((c, j) => (
              <div key={c.id} className="crit-row">
                <input
                  className="crit-text"
                  value={c.text}
                  placeholder={`Marking point ${j + 1}`}
                  onChange={(e) => set({ criteria: setAt(p.criteria, j, { ...c, text: e.target.value }) })}
                />
                <input
                  className="crit-marks"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={c.marks}
                  aria-label="Marks"
                  onChange={(e) => set({ criteria: setAt(p.criteria, j, { ...c, marks: Number(e.target.value) }) })}
                />
                <button type="button" className="crit-x" aria-label="Remove marking point" onClick={() => set({ criteria: removeAt(p.criteria, j) })}>
                  ×
                </button>
              </div>
            ))}
            <AddButton onClick={() => set({ criteria: [...p.criteria, { id: nextId('c', p.criteria.map((c) => c.id)), text: '', marks: 1 }] })}>
              Add marking point
            </AddButton>
          </ItemCard>
        );
      })}
      <AddButton
        onClick={() =>
          onChange([...value, { id: nextId('p', value.map((p) => p.id)), kind: 'translation', prompt: '', modelAnswer: [], criteria: [] }])
        }
      >
        Add exam question
      </AddButton>
    </>
  );
}

function RoundsEditor({ value, onChange }: { value: TranslationRound[]; onChange: (v: TranslationRound[]) => void }) {
  return (
    <>
      <p className="small muted editor-tip">
        Prefer sentences whose order changes in English — verb before subject, kāna before its ism, a pronoun like بِهِ moving to the end. 3–4 phrases each.
      </p>
      {value.map((r, i) => {
        const set = (patch: Partial<TranslationRound>) => onChange(setAt(value, i, { ...r, ...patch }));
        const n = r.chunks.length;
        const posOf = (id: string) => r.englishOrder.indexOf(id) + 1;
        const setPos = (id: string, pos: number) => {
          const rest = r.englishOrder.filter((x) => x !== id);
          rest.splice(pos - 1, 0, id);
          set({ englishOrder: rest });
        };
        return (
          <ItemCard key={r.id} title={`Round ${i + 1}`} onRemove={() => onChange(removeAt(value, i))}>
            <p className="sub-label">Phrases in Arabic order · English position</p>
            {r.chunks.map((c, j) => (
              <div key={c.id} className="chunk-row">
                <input
                  className="ar-input"
                  dir="rtl"
                  lang="ar"
                  value={c.arabic}
                  placeholder="Arabic phrase"
                  onChange={(e) => set({ chunks: setAt(r.chunks, j, { ...c, arabic: e.target.value }) })}
                />
                <input
                  value={c.english}
                  placeholder="English"
                  onChange={(e) => set({ chunks: setAt(r.chunks, j, { ...c, english: e.target.value }) })}
                />
                <select value={posOf(c.id) || ''} aria-label="English position" onChange={(e) => setPos(c.id, Number(e.target.value))}>
                  {Array.from({ length: n }, (_, k) => (
                    <option key={k} value={k + 1}>
                      {k + 1}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="crit-x"
                  aria-label="Remove phrase"
                  onClick={() => set({ chunks: removeAt(r.chunks, j), englishOrder: r.englishOrder.filter((x) => x !== c.id) })}
                >
                  ×
                </button>
              </div>
            ))}
            <AddButton
              onClick={() => {
                const id = nextLetter(r.chunks.map((c) => c.id));
                set({ chunks: [...r.chunks, { id, arabic: '', english: '' }], englishOrder: [...r.englishOrder, id] });
              }}
            >
              Add phrase
            </AddButton>
            {n > 1 && (
              <p className="order-preview">
                English: {r.englishOrder.map((id) => r.chunks.find((c) => c.id === id)?.english || '…').join(' ')}
              </p>
            )}
            <div className="two-col">
              <TextInput label="Decoy 1" value={r.decoys[0]} onChange={(v) => set({ decoys: [v, r.decoys[1]] })} />
              <TextInput label="Decoy 2" value={r.decoys[1]} onChange={(v) => set({ decoys: [r.decoys[0], v] })} />
            </div>
            <TextArea label="Note shown after checking (optional)" value={r.note} onChange={(v) => set({ note: v || undefined })} rows={2} />
          </ItemCard>
        );
      })}
      <AddButton
        onClick={() =>
          onChange([...value, { id: nextId('t', value.map((r) => r.id)), chunks: [], englishOrder: [], decoys: ['', ''] }])
        }
      >
        Add translation round
      </AddButton>
    </>
  );
}

/* ---------------- main editor ---------------- */

interface Props {
  kitab: Kitab;
  initial: Entry;
  isNew: boolean;
  onSave: (e: Entry) => Promise<boolean>;
  onDelete: () => Promise<boolean>;
  onClose: () => void;
  live: boolean;
}

export default function EntryEditor({ kitab, initial, isNew, onSave, onDelete, onClose, live }: Props) {
  const [e, setE] = useState<Entry>(initial);
  const [mode, setMode] = useState<'form' | 'json'>('form');
  const [json, setJson] = useState('');
  const [jsonErr, setJsonErr] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);
  const { entriesFor } = useContent();
  const bookKeywords = useMemo(() => collectKeywords(entriesFor(kitab.id)).map((k) => k.keyword), [entriesFor, kitab.id]);
  const dirty = useMemo(() => JSON.stringify(e) !== JSON.stringify(initial), [e, initial]);

  const set = (patch: Partial<Entry>) => {
    setE((x) => ({ ...x, ...patch }));
    setSavedAt(null);
  };
  const isHadith = kitab.subject === 'Ḥadīth';

  const openJson = () => {
    setJson(JSON.stringify(entryContent(e), null, 2));
    setJsonErr(null);
    setMode('json');
  };
  const applyJson = () => {
    try {
      const parsed = JSON.parse(json) as Partial<EntryContent>;
      if (typeof parsed !== 'object' || !parsed) throw new Error('Not an object');
      set({
        ...parsed,
        explanation: parsed.explanation ?? [],
        examPaper: parsed.examPaper ?? [],
        translationRounds: parsed.translationRounds ?? [],
      } as Partial<Entry>);
      setFormKey((k) => k + 1);
      setMode('form');
    } catch (err) {
      setJsonErr((err as Error).message);
    }
  };

  const save = async () => {
    const errs = validateEntry(e);
    setErrors(errs);
    if (errs.length) return;
    setSaving(true);
    const ok = await onSave(e);
    setSaving(false);
    if (ok) setSavedAt(Date.now());
  };

  const madhhab = e.madhhab ?? { hanafi: EMPTY_RULING, shafii: EMPTY_RULING, others: [] };
  const rules = e.rules ?? { coreRule: [], examples: [], definitions: [] };

  return (
    <div className="editor">
      <div className="editor-head">
        <button className="back-link" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg> Entries
        </button>
        <div className="editor-modes">
          <button className={'chip' + (mode === 'form' ? ' on' : '')} onClick={() => setMode('form')}>Form</button>
          <button className={'chip' + (mode === 'json' ? ' on' : '')} onClick={openJson}>JSON</button>
        </div>
      </div>
      <h2 className="editor-title">
        {isNew ? `New ${kitab.entryLabel.toLowerCase()}` : `${kitab.entryLabel} ${e.position}`}
        <span className="arabic" lang="ar">{kitab.titleArabic}</span>
      </h2>

      {mode === 'json' ? (
        <div className="json-pane">
          <p className="small muted">
            Paste or edit the whole entry as JSON — handy for bulk notes. Applying replaces the form.
          </p>
          <textarea className="json-area" value={json} onChange={(ev) => setJson(ev.target.value)} spellCheck={false} rows={22} />
          {jsonErr && <p className="note note-red">Invalid JSON: {jsonErr}</p>}
          <button className="btn btn-primary btn-block" onClick={applyJson}>Apply to form</button>
        </div>
      ) : (
        <div className="egroups" key={formKey}>
          <Group title="Basics" open>
            <div className="two-col">
              <TextInput label="Number" type="number" value={String(e.position)} onChange={(v) => set({ position: Number(v) })} />
              <TextInput label="Page reference" value={e.pageRef} onChange={(v) => set({ pageRef: v || undefined })} placeholder="p. 267" />
            </div>
            <TextInput label="Title (English)" value={e.title} onChange={(v) => set({ title: v })} />
            <TextInput label="Title (Arabic, optional)" value={e.titleArabic} arabic onChange={(v) => set({ titleArabic: v || undefined })} />
            <TextInput label="Topic" value={e.topic} onChange={(v) => set({ topic: v })} />
            <KeywordsInput value={e.keywords} onChange={(v) => set({ keywords: v })} suggestions={bookKeywords} />
          </Group>

          <Group title="Arabic text & translation" open={isNew}>
            <TextArea label="Arabic text (with ḥarakāt)" value={e.arabic} arabic rows={7} onChange={(v) => set({ arabic: v })} />
            <TextArea label="English translation" value={e.translation} rows={6} onChange={(v) => set({ translation: v })} />
          </Group>

          {isHadith && (
            <Group title="Narrator & source">
              {e.narratorAndSource ? (
                <>
                  <div className="two-col">
                    <TextInput label="Narrator (English)" value={e.narratorAndSource.narratorEnglish} onChange={(v) => set({ narratorAndSource: { ...e.narratorAndSource!, narratorEnglish: v } })} />
                    <TextInput label="Narrator (Arabic)" arabic value={e.narratorAndSource.narratorArabic} onChange={(v) => set({ narratorAndSource: { ...e.narratorAndSource!, narratorArabic: v } })} />
                  </div>
                  <div className="two-col">
                    <TextInput label="Source (English)" value={e.narratorAndSource.sourceEnglish} onChange={(v) => set({ narratorAndSource: { ...e.narratorAndSource!, sourceEnglish: v } })} />
                    <TextInput label="Source (Arabic)" arabic value={e.narratorAndSource.sourceArabic} onChange={(v) => set({ narratorAndSource: { ...e.narratorAndSource!, sourceArabic: v } })} />
                  </div>
                  <TextArea label="Grading / chain note" value={e.narratorAndSource.grading} rows={2} onChange={(v) => set({ narratorAndSource: { ...e.narratorAndSource!, grading: v || undefined } })} />
                  <button className="link-btn subtle" onClick={() => set({ narratorAndSource: undefined })}>Remove narrator & source</button>
                </>
              ) : (
                <AddButton onClick={() => set({ narratorAndSource: { narratorArabic: '', narratorEnglish: '', sourceArabic: '', sourceEnglish: '' } })}>
                  Add narrator & source
                </AddButton>
              )}
            </Group>
          )}

          <Group title="Explanation & notes" count={e.explanation.length}>
            <SectionsEditor label="Section" value={e.explanation} onChange={(v) => set({ explanation: v })} />
          </Group>

          {kitab.tabStyle === 'madhhab' ? (
            <>
              <Group title="Ḥanafī ruling">
                <RulingEditor value={madhhab.hanafi} onChange={(v) => set({ madhhab: { ...madhhab, hanafi: v } })} />
              </Group>
              <Group title="Shāfiʿī ruling">
                <RulingEditor value={madhhab.shafii} onChange={(v) => set({ madhhab: { ...madhhab, shafii: v } })} />
              </Group>
              <Group title="Other madhhabs" count={madhhab.others.length}>
                {madhhab.others.map((o, i) => (
                  <ItemCard key={i} title={o.school || `School ${i + 1}`} onRemove={() => set({ madhhab: { ...madhhab, others: removeAt(madhhab.others, i) } })}>
                    <TextInput label="School" value={o.school} onChange={(v) => set({ madhhab: { ...madhhab, others: setAt(madhhab.others, i, { ...o, school: v }) } })} placeholder="Mālikī, Ḥanbalī, Salafī / Ahl al-Ḥadīth…" />
                    <RulingEditor value={o} onChange={(v) => set({ madhhab: { ...madhhab, others: setAt(madhhab.others, i, { ...v, school: o.school }) } })} />
                  </ItemCard>
                ))}
                <AddButton onClick={() => set({ madhhab: { ...madhhab, others: [...madhhab.others, { school: '', summary: '', rulings: [] }] } })}>
                  Add school
                </AddButton>
              </Group>
            </>
          ) : (
            <>
              <Group title="Core rule" count={rules.coreRule.length}>
                <SectionsEditor label="Rule section" value={rules.coreRule} onChange={(v) => set({ rules: { ...rules, coreRule: v } })} />
              </Group>
              <Group title="Examples" count={rules.examples.length}>
                {rules.examples.map((x, i) => (
                  <ItemCard key={i} title={`Example ${i + 1}`} onRemove={() => set({ rules: { ...rules, examples: removeAt(rules.examples, i) } })}>
                    <TextArea label="Arabic" arabic rows={2} value={x.arabic} onChange={(v) => set({ rules: { ...rules, examples: setAt(rules.examples, i, { ...x, arabic: v }) } })} />
                    <TextInput label="English" value={x.english} onChange={(v) => set({ rules: { ...rules, examples: setAt(rules.examples, i, { ...x, english: v || undefined }) } })} />
                    <TextInput label="What it shows" value={x.note} onChange={(v) => set({ rules: { ...rules, examples: setAt(rules.examples, i, { ...x, note: v || undefined }) } })} />
                  </ItemCard>
                ))}
                <AddButton onClick={() => set({ rules: { ...rules, examples: [...rules.examples, { arabic: '' }] } })}>Add example</AddButton>
              </Group>
              <Group title="Key definitions" count={rules.definitions.length}>
                {rules.definitions.map((d, i) => (
                  <ItemCard key={i} title={d.term || `Definition ${i + 1}`} onRemove={() => set({ rules: { ...rules, definitions: removeAt(rules.definitions, i) } })}>
                    <div className="two-col">
                      <TextInput label="Term" value={d.term} onChange={(v) => set({ rules: { ...rules, definitions: setAt(rules.definitions, i, { ...d, term: v }) } })} />
                      <TextInput label="Arabic" arabic value={d.termArabic} onChange={(v) => set({ rules: { ...rules, definitions: setAt(rules.definitions, i, { ...d, termArabic: v || undefined }) } })} />
                    </div>
                    <TextArea label="Definition" rows={3} value={d.definition} onChange={(v) => set({ rules: { ...rules, definitions: setAt(rules.definitions, i, { ...d, definition: v }) } })} />
                  </ItemCard>
                ))}
                <AddButton onClick={() => set({ rules: { ...rules, definitions: [...rules.definitions, { term: '', definition: '' }] } })}>Add definition</AddButton>
              </Group>
            </>
          )}

          <Group title="Exam paper" count={e.examPaper.length}>
            <ExamEditor value={e.examPaper} onChange={(v) => set({ examPaper: v })} />
          </Group>

          <Group title="Translate Game rounds" count={e.translationRounds.length}>
            <RoundsEditor value={e.translationRounds} onChange={(v) => set({ translationRounds: v })} />
          </Group>
        </div>
      )}

      {errors.length > 0 && (
        <div className="note note-red editor-errors">
          <b>Fix before publishing:</b>
          <ul>
            {errors.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="publish-bar">
        <span className="publish-state small">
          {saving ? 'Publishing…' : savedAt ? (live ? 'Published to all students' : 'Saved on this device (demo)') : dirty ? 'Unsaved changes' : 'No changes'}
        </span>
        <button className="btn btn-primary" onClick={save} disabled={saving || (!dirty && !isNew)}>
          {live ? 'Publish' : 'Save'}
        </button>
      </div>

      {!isNew && (
        <div className="danger-zone">
          {!confirmDel ? (
            <button className="link-btn subtle" onClick={() => setConfirmDel(true)}>Delete this entry</button>
          ) : (
            <div className="confirm">
              <span>Delete “{e.title || 'Untitled'}” for every student? This can’t be undone.</span>
              <button className="btn" onClick={() => setConfirmDel(false)}>Cancel</button>
              <button
                className="btn btn-danger"
                onClick={async () => {
                  if (await onDelete()) onClose();
                }}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
