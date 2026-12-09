import { useMemo, useState } from 'react';
import type { Entry, Kitab } from '../data/schema';
import { GLOSSARY, glossaryCount, termId, type GlossaryTerm } from '../data/glossary';
import { stripHarakat } from '../lib/arabic';
import { countdownLabel } from '../lib/dates';
import { load, save } from '../lib/storage';
import { useContent } from '../state/content';
import Text from './Text';

/** “Learned” ticks for glossary terms, kept on this device. */
export const loadLearned = (): Record<string, true> => load('termsLearned', {});

interface Props {
  kitab: Kitab;
  onPickKitab: (id: string) => void;
  onBack: () => void;
  onOpenEntry: (kitabId: string, entryId: string) => void;
}

type Show = 'all' | 'learn';

const fold = (s: string) =>
  stripHarakat(s)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[ʿʾ'’`]/g, '')
    .toLowerCase();

/** Entries of this kitab where the term comes up: tagged with its keyword, or its Arabic word is in the matn. */
function refsFor(t: GlossaryTerm, entries: Entry[]): Entry[] {
  const words = t.arabic
    .split(/[\/·]/)
    .map((w) => stripHarakat(w).trim())
    .filter((w) => w.replace(/\s/g, '').length >= 3);
  return entries.filter(
    (e) => (t.keyword && e.keywords?.includes(t.keyword)) || words.some((w) => stripHarakat(e.arabic).includes(w)),
  );
}

export default function KeyTerms({ kitab, onPickKitab, onBack, onOpenEntry }: Props) {
  const { kitabs, entriesFor } = useContent();
  const groups = GLOSSARY[kitab.id] ?? [];
  const entries = entriesFor(kitab.id);
  const [learned, setLearned] = useState(loadLearned);
  const [memorise, setMemorise] = useState(() => load('termsMemorise', false));
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [show, setShow] = useState<Show>('all');
  const [query, setQuery] = useState('');

  const total = glossaryCount(kitab.id);
  const done = groups.reduce((n, g) => n + g.terms.filter((t) => learned[termId(kitab.id, t)]).length, 0);
  const books = kitabs.filter((k) => glossaryCount(k.id) > 0);

  const toggleLearned = (id: string) =>
    setLearned((l) => {
      const next = { ...l };
      if (next[id]) delete next[id];
      else next[id] = true;
      save('termsLearned', next);
      return next;
    });
  const toggleMemorise = () =>
    setMemorise((v) => {
      save('termsMemorise', !v);
      setRevealed({});
      return !v;
    });

  const q = fold(query.trim());
  const shown = useMemo(
    () =>
      groups
        .map((g) => ({
          heading: g.heading,
          terms: g.terms.filter(
            (t) =>
              (show === 'all' || !learned[termId(kitab.id, t)]) &&
              (!q || fold(`${t.term} ${t.arabic} ${t.meaning} ${t.note ?? ''}`).includes(q)),
          ),
        }))
        .filter((g) => g.terms.length),
    [groups, show, learned, q, kitab.id],
  );

  return (
    <div className="terms-page">
      <button className="back-link" onClick={onBack}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg> Library
      </button>

      {books.length > 1 && (
        <div className="subject-tabs terms-books" role="tablist" aria-label="Book">
          {books.map((k) => (
            <button
              key={k.id}
              role="tab"
              aria-selected={k.id === kitab.id}
              className={'subject-tab' + (k.id === kitab.id ? ' on' : '')}
              onClick={() => onPickKitab(k.id)}
            >
              <Text>{k.title}</Text>
            </button>
          ))}
        </div>
      )}

      <header className="terms-head">
        <p className="paper-kicker">Key terms to memorise</p>
        <p className="arabic terms-title-ar" lang="ar">{kitab.titleArabic}</p>
        <h1 className="lib-title"><Text>{kitab.title}</Text></h1>
        <p className="small muted">
          {kitab.subject} · exam {countdownLabel(kitab.examDate).toLowerCase()} · <Text>{kitab.syllabus}</Text>
        </p>
      </header>

      {total === 0 ? (
        <div className="card empty">
          <p className="empty-title">No key terms for this book yet</p>
          <p className="small muted">They are added together with the book’s notes.</p>
        </div>
      ) : (
        <>
          <section className="terms-progress" aria-label="Progress">
            <div className="terms-progress-row">
              <span className="stat-n">{done}<small>/{total}</small></span>
              <span className="stat-l">learned</span>
            </div>
            <span className="bar"><span style={{ width: `${(done / total) * 100}%` }} /></span>
          </section>

          <div className="terms-tools">
            <input
              className="terms-search"
              type="search"
              value={query}
              placeholder="Search terms, Arabic or meaning"
              aria-label="Search key terms"
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="terms-chips">
              <button className={'chip' + (show === 'all' ? ' on' : '')} onClick={() => setShow('all')}>All</button>
              <button className={'chip' + (show === 'learn' ? ' on' : '')} onClick={() => setShow('learn')}>
                To learn · {total - done}
              </button>
              <button className={'chip' + (memorise ? ' on' : '')} aria-pressed={memorise} onClick={toggleMemorise}>
                Memorise mode
              </button>
            </div>
            {memorise && <p className="small muted">Meanings are hidden — say each one aloud, then tap to check.</p>}
          </div>

          {shown.length === 0 && (
            <p className="small muted terms-none">{show === 'learn' && !q ? 'All learned — well done.' : 'No terms match.'}</p>
          )}

          {shown.map((g) => (
            <section key={g.heading} className="block terms-group">
              <h2 className="h2">
                <Text>{g.heading}</Text> <span className="terms-count">{g.terms.length}</span>
              </h2>
              <ul className="terms-list">
                {g.terms.map((t) => {
                  const id = termId(kitab.id, t);
                  const isLearned = !!learned[id];
                  const hidden = memorise && !revealed[id];
                  const refs = refsFor(t, entries);
                  return (
                    <li key={id} className={'term' + (isLearned ? ' learned' : '')}>
                      <div className="term-top">
                        <span className="term-name"><Text>{t.term}</Text></span>
                        <span className="arabic term-ar" lang="ar" dir="rtl">{t.arabic}</span>
                      </div>
                      {hidden ? (
                        <button className="term-reveal" onClick={() => setRevealed((r) => ({ ...r, [id]: true }))}>
                          Tap to reveal the meaning
                        </button>
                      ) : (
                        <>
                          <p className="term-meaning"><Text>{t.meaning}</Text></p>
                          {t.note && <p className="term-note"><Text>{t.note}</Text></p>}
                        </>
                      )}
                      <div className="term-foot">
                        {refs.length > 0 && (
                          <span className="term-refs">
                            {refs.map((e) => (
                              <button key={e.id} className="term-ref" onClick={() => onOpenEntry(kitab.id, e.id)}>
                                {kitab.entryLabel} {e.position}
                              </button>
                            ))}
                          </span>
                        )}
                        <button className={'term-check' + (isLearned ? ' on' : '')} aria-pressed={isLearned} onClick={() => toggleLearned(id)}>
                          {isLearned ? '✓ Learned' : 'Mark learned'}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
