import { useState, type ReactNode } from 'react';
import { PROMPT_LABELS, type Entry, type ExamPrompt } from '../../data/schema';
import { gradeKey, useProgress } from '../../state/progress';
import Text from '../Text';

export const promptLabel = (p: ExamPrompt): string => p.label || PROMPT_LABELS[p.kind] || 'Question';
export const promptMarks = (p: ExamPrompt) => p.criteria.reduce((m, c) => m + c.marks, 0);

/** Grades are stored per entry; whole-book questions use a pseudo entry with just an id and kitab. */
export const gradeTarget = (id: string, kitabId: string) => ({ id, kitabId, examPaper: [] }) as unknown as Entry;

interface Props {
  /** The entry (or pseudo entry) the grade is stored under. */
  owner: Entry;
  prompt: ExamPrompt;
  /** Shown in the corner, e.g. "Q3". */
  num: string;
  /** Replaces the prompt text, e.g. the Arabic passage to translate. */
  body?: ReactNode;
  /** Scratchpad starts open (Translations). */
  padOpen?: boolean;
  revealLabel?: string;
  onNext?: () => void;
}

/** One question: scratchpad → reveal model answer → tick marking points → record (feeds Needs Revision). */
export default function PromptCard({ owner, prompt, num, body, padOpen: startOpen, revealLabel = 'Reveal marking scheme', onNext }: Props) {
  const { data, drafts, grade, setDraft } = useProgress();
  const key = gradeKey(owner, prompt);
  const saved = data.grades[key];
  const [pad, setPad] = useState(!!startOpen);
  const [revealed, setRevealed] = useState(false);
  const [ticks, setTicks] = useState<Set<string>>(
    () => new Set(prompt.criteria.filter((c) => saved && !saved.missed.includes(c.id)).map((c) => c.id)),
  );
  const [justSaved, setJustSaved] = useState(false);
  const total = promptMarks(prompt);
  const earned = prompt.criteria.filter((c) => ticks.has(c.id)).reduce((m, c) => m + c.marks, 0);

  const toggle = (id: string) => {
    const next = new Set(ticks);
    next.has(id) ? next.delete(id) : next.add(id);
    setTicks(next);
    setJustSaved(false);
  };
  const record = () => {
    grade(owner, prompt, earned, total, prompt.criteria.filter((c) => !ticks.has(c.id)).map((c) => c.id));
    setJustSaved(true);
  };

  return (
    <section className="card question">
      <div className="q-head">
        <span className="q-num">{num}</span>
        <span className={'tag tag-kind-' + prompt.kind}>{promptLabel(prompt)}</span>
        <span className="q-marks">[{total} marks]</span>
      </div>
      {body ?? <p className="q-prompt"><Text>{prompt.prompt}</Text></p>}

      <div className={'pad' + (pad ? ' open' : '')}>
        <button className="pad-toggle" onClick={() => setPad((v) => !v)} aria-expanded={pad}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z" /></svg>
          Scratchpad {drafts[key] ? <span className="muted">· draft saved</span> : <span className="muted">· optional</span>}
        </button>
        {pad && (
          <textarea
            className="pad-area"
            value={drafts[key] ?? ''}
            onChange={(e) => setDraft(key, e.target.value)}
            placeholder="Write your answer as you would in the exam…"
            rows={6}
          />
        )}
      </div>

      {!revealed ? (
        <button className="btn btn-primary btn-block reveal-btn" onClick={() => setRevealed(true)}>
          {revealLabel}
        </button>
      ) : (
        <div className="scheme">
          <div className="scheme-face">
            <p className="scheme-label">Model answer</p>
            <ul className="points">
              {prompt.modelAnswer.map((m, i) => (
                <li key={i}><Text>{m}</Text></li>
              ))}
            </ul>
            <div className="check-head">
              <p className="scheme-label">Self-grade</p>
              <span className="check-total"><b>{earned}</b>/{total}</span>
            </div>
            <ul className="checklist">
              {prompt.criteria.map((c) => {
                const on = ticks.has(c.id);
                return (
                  <li key={c.id}>
                    <button className={'check' + (on ? ' on' : '')} role="checkbox" aria-checked={on} onClick={() => toggle(c.id)}>
                      <span className="check-box">
                        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
                      </span>
                      <span className="check-text"><Text>{c.text}</Text></span>
                      <span className="check-marks">{c.marks}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <button className="btn btn-primary btn-block" onClick={record}>{saved ? 'Update grade' : 'Record grade'}</button>
            {justSaved && (
              <div className="after-save">
                <p className={'note ' + (earned === total ? 'note-emerald' : 'note-gold')}>
                  {earned === total ? `Full marks — ${total}/${total}.` : `${earned}/${total}. Missed points saved to Needs Revision.`}
                </p>
                {onNext && <button className="btn btn-block" onClick={onNext}>Next</button>}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
