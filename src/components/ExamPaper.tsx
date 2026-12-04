import { useState } from 'react';
import { PROMPT_LABELS, type Entry, type ExamPrompt, type Kitab } from '../data/schema';
import { stripHarakat } from '../lib/arabic';
import { entryStanding, gradeKey, useProgress } from '../state/progress';
import { load, save } from '../lib/storage';
import Segmented from './Segmented';
import Text from './Text';

interface Props {
  entry: Entry;
  kitab: Kitab;
  /** All entries of this kitab, in order. */
  entries: Entry[];
  index: number;
  onPick: (i: number) => void;
}

const promptLabel = (p: ExamPrompt): string => p.label || PROMPT_LABELS[p.kind] || 'Question';

export default function ExamPaper(props: Props) {
  if (props.entry.examPaper.length === 0) {
    return (
      <div className="card empty">
        <p className="empty-title">No exam paper yet</p>
        <p className="small muted">Questions for this {props.kitab.entryLabel.toLowerCase()} will appear once they are added.</p>
      </div>
    );
  }
  return <Paper {...props} />;
}

function Paper({ entry, kitab, entries, index, onPick }: Props) {
  const { data, drafts, grade: saveGrade, setDraft: saveDraft, clearEntry } = useProgress();
  const grades = data.grades;
  const hadith = entry;
  const gk = (p: ExamPrompt) => gradeKey(entry, p);
  const paper = entry.examPaper;
  const firstUngraded = paper.findIndex((p) => !grades[gk(p)]);
  const [q, setQ] = useState(firstUngraded < 0 ? 0 : firstUngraded);
  const [harakat, setHarakat] = useState(() => load('examHarakat', true));
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState<Record<string, Set<string>>>({});
  const [padOpen, setPadOpen] = useState<Record<string, boolean>>({});
  const [justSaved, setJustSaved] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(firstUngraded < 0);

  const prompt = paper[q];
  const totalMarks = paper.reduce((n, p) => n + p.criteria.reduce((m, c) => m + c.marks, 0), 0);
  const standing = entryStanding(entry, grades);
  const revisionQueue = entries.filter((e) => entryStanding(e, grades).needsRevision);
  const savedGrade = grades[gk(prompt)];
  const ticks = checked[prompt.id] ?? new Set(prompt.criteria.filter((c) => savedGrade && !savedGrade.missed.includes(c.id)).map((c) => c.id));
  const qMarks = prompt.criteria.reduce((m, c) => m + c.marks, 0);
  const earnedNow = prompt.criteria.filter((c) => ticks.has(c.id)).reduce((m, c) => m + c.marks, 0);
  const isRevealed = revealed[prompt.id];
  const saved = savedGrade;

  const toggleHarakat = () => {
    setHarakat((v) => {
      save('examHarakat', !v);
      return !v;
    });
  };
  const toggleTick = (cid: string) => {
    const next = new Set(ticks);
    next.has(cid) ? next.delete(cid) : next.add(cid);
    setChecked((prev) => ({ ...prev, [prompt.id]: next }));
    setJustSaved(null);
  };
  const record = () => {
    const missed = prompt.criteria.filter((c) => !ticks.has(c.id)).map((c) => c.id);
    saveGrade(entry, prompt, earnedNow, qMarks, missed);
    setChecked((prev) => ({ ...prev, [prompt.id]: ticks }));
    setJustSaved(prompt.id);
  };
  const goQ = (i: number) => {
    setQ(i);
    setJustSaved(null);
    setShowSummary(false);
    window.scrollTo({ top: document.getElementById('paper-q')!.offsetTop - 90, behavior: 'smooth' });
  };
  const retake = () => {
    clearEntry(entry);
    setRevealed({});
    setChecked({});
    setJustSaved(null);
    setShowSummary(false);
    setQ(0);
  };

  return (
    <div className="exam">
      {/* ---- Paper header + matn ---- */}
      <section className="paper">
        <div className="paper-head">
          <div>
            <p className="paper-kicker"><span className="badge-gold">{kitab.entryLabel} {entry.position}</span> Examination paper</p>
            <h1 className="paper-title">
              <Text>{hadith.title}</Text>
            </h1>
          </div>
          <div className="paper-marks">
            <span>{totalMarks}</span>marks
          </div>
        </div>
        <div className="paper-tools">
          <button className={'switch' + (!harakat ? ' on' : '')} onClick={toggleHarakat} aria-pressed={!harakat}>
            <span className="switch-track"><span className="switch-thumb" /></span>
            Exam conditions — hide ḥarakāt
          </button>
        </div>
        <p className="arabic paper-matn" lang="ar" dir="rtl" key={String(harakat)}>
          {harakat ? hadith.arabic : stripHarakat(hadith.arabic)}
        </p>
      </section>

      {/* ---- Question stepper ---- */}
      <div id="paper-q" className="paper-steps">
        <Segmented<string>
          label="Questions"
          value={showSummary ? '' : String(q)}
          onChange={(v) => goQ(Number(v))}
          options={paper.map((p, i) => {
            const g = grades[gk(p)];
            return {
              value: String(i),
              label: `Q${i + 1}`,
              tone: 'ink' as const,
              badge: g ? (g.missed.length ? `${g.earned}/${g.total}` : '✓') : undefined,
            };
          })}
        />
      </div>

      {showSummary ? (
        <section className="card summary" key="summary">
          <p className="summary-kicker">Paper result</p>
          <p className="summary-score">
            {standing.earned}
            <span>/{totalMarks}</span>
          </p>
          <ul className="summary-list">
            {paper.map((p, i) => {
              const g = grades[gk(p)];
              return (
                <li key={p.id}>
                  <button className="summary-row" onClick={() => goQ(i)}>
                    <span className="summary-q">Q{i + 1}</span>
                    <span className="summary-main">
                      <span>{promptLabel(p)}</span>
                      <span className="bar"><span style={{ width: `${g ? (g.earned / g.total) * 100 : 0}%` }} /></span>
                    </span>
                    <span className="summary-n">{g ? `${g.earned}/${g.total}` : '—'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {standing.needsRevision ? (
            <p className="note note-gold">
              {standing.missedCriteria} marking point{standing.missedCriteria === 1 ? '' : 's'} missed — this {kitab.entryLabel.toLowerCase()} is in your Needs Revision queue.
            </p>
          ) : (
            <p className="note note-emerald">Every marking point covered.</p>
          )}
          <div className="row-btns">
            <button className="btn" onClick={retake}>Retake paper</button>
            {index < entries.length - 1 ? (
              <button className="btn btn-primary" onClick={() => onPick(index + 1)}>Next {kitab.entryLabel.toLowerCase()}</button>
            ) : (
              <button className="btn btn-primary" onClick={() => onPick(0)}>Back to {kitab.entryLabel.toLowerCase()} 1</button>
            )}
          </div>
        </section>
      ) : (
        <section className="card question" key={prompt.id}>
          <div className="q-head">
            <span className="q-num">Q{q + 1}</span>
            <span className={'tag tag-kind-' + prompt.kind}>{promptLabel(prompt)}</span>
            <span className="q-marks">[{qMarks} marks]</span>
          </div>
          <p className="q-prompt"><Text>{prompt.prompt}</Text></p>

          <div className={'pad' + (padOpen[prompt.id] ? ' open' : '')}>
            <button
              className="pad-toggle"
              onClick={() => setPadOpen((p) => ({ ...p, [prompt.id]: !p[prompt.id] }))}
              aria-expanded={!!padOpen[prompt.id]}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z" /></svg>
              Scratchpad {drafts[gk(prompt)] ? <span className="muted">· draft saved</span> : <span className="muted">· optional</span>}
            </button>
            {padOpen[prompt.id] && (
              <textarea
                className="pad-area"
                value={drafts[gk(prompt)] ?? ''}
                onChange={(e) => saveDraft(gk(prompt), e.target.value)}
                placeholder="Write your answer as you would in the exam…"
                rows={6}
                autoFocus
              />
            )}
          </div>

          {!isRevealed ? (
            <button className="btn btn-primary btn-block reveal-btn" onClick={() => setRevealed((r) => ({ ...r, [prompt.id]: true }))}>
              Reveal marking scheme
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
                  <span className="check-total">
                    <b>{earnedNow}</b>/{qMarks}
                  </span>
                </div>
                <ul className="checklist">
                  {prompt.criteria.map((c) => {
                    const on = ticks.has(c.id);
                    return (
                      <li key={c.id}>
                        <button className={'check' + (on ? ' on' : '')} role="checkbox" aria-checked={on} onClick={() => toggleTick(c.id)}>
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

                <button className="btn btn-primary btn-block" onClick={record}>
                  {saved ? 'Update grade' : 'Record grade'}
                </button>

                {justSaved === prompt.id && (
                  <div className="after-save">
                    <p className={'note ' + (earnedNow === qMarks ? 'note-emerald' : 'note-gold')}>
                      {earnedNow === qMarks
                        ? `Full marks — ${qMarks}/${qMarks}.`
                        : `${earnedNow}/${qMarks}. Missed points saved to Needs Revision.`}
                    </p>
                    {q < paper.length - 1 ? (
                      <button className="btn btn-block" onClick={() => goQ(q + 1)}>Next question</button>
                    ) : (
                      <button className="btn btn-block" onClick={() => setShowSummary(true)}>See paper result</button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ---- Needs Revision queue ---- */}
      <section className="revision">
        <h2 className="h2">Needs revision</h2>
        {revisionQueue.length === 0 ? (
          <p className="muted small">Anything in this book where you miss marking points gathers here. Reset progress from the index.</p>
        ) : (
          <ul className="stand-list">
            {revisionQueue.map((h) => {
              const i = entries.findIndex((x) => x.id === h.id);
              const id = h.id;
              const s = entryStanding(h, grades);
              return (
                <li key={id}>
                  <button className="stand-row" onClick={() => onPick(i)}>
                    <span className="toc-num gold">{h.position}</span>
                    <span className="stand-main">
                      <span className="stand-title"><Text>{h.title}</Text></span>
                      <span className="bar gold"><span style={{ width: `${s.total ? (s.earned / s.total) * 100 : 0}%` }} /></span>
                      <span className="muted small">
                        {s.missedCriteria} point{s.missedCriteria === 1 ? '' : 's'} missed · {s.earned}/{s.total} on graded questions
                      </span>
                    </span>
                    <svg className="row-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
