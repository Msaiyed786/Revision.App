import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Kitab } from '../../data/schema';
import { countdownLabel } from '../../lib/dates';
import { load, save } from '../../lib/storage';
import { useContent } from '../../state/content';
import { gradeKey, useProgress } from '../../state/progress';
import Text from '../Text';
import { questionItems, termItems, translationItems } from './items';
import QuestionsArea from './QuestionsArea';
import TermsArea from './TermsArea';
import TranslationsArea from './TranslationsArea';

export type Area = 'terms' | 'translations' | 'questions';

const AREAS: { id: Area; title: string; titleAr: string; blurb: string; unit: string }[] = [
  { id: 'terms', title: 'Key Terms', titleAr: 'الْمُصْطَلَحَاتُ', blurb: 'Flashcards of every key word to memorise, book by book.', unit: 'terms' },
  { id: 'translations', title: 'Translations', titleAr: 'التَّرْجَمَةُ', blurb: 'Translate the text yourself on the scratchpad, then check.', unit: 'passages' },
  { id: 'questions', title: 'Exam-style Questions', titleAr: 'الْأَسْئِلَةُ', blurb: 'Long answers, scenarios and multiple choice with marking schemes.', unit: 'questions' },
];

interface Props {
  /** Opens the per-section exam paper (the old Exam Prep) for a book. */
  onOpenPapers: (kitabId: string) => void;
  /** Changes when the Exam Prep tab is tapped again: return to the hub. */
  home: number;
}

interface Nav {
  area: Area | null;
  kitabId: string | null;
}

export function BackLink({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button className="back-link" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg> {children}
    </button>
  );
}

/** Exam Prep: pick an area (Key Terms · Translations · Exam-style Questions), then a book by subject. */
export default function ExamPrep({ onOpenPapers, home }: Props) {
  const { kitabs, entriesFor } = useContent();
  const { data } = useProgress();
  const [nav, setNav] = useState<Nav>(() => load('examPrepNav', { area: null, kitabId: null }));
  useEffect(() => save('examPrepNav', nav), [nav]);
  useEffect(() => {
    if (home) setNav({ area: null, kitabId: null });
  }, [home]);
  const go = (n: Nav) => {
    setNav(n);
    window.scrollTo({ top: 0 });
  };

  /** How much each book has in each area, and how much of it is done. */
  const stats = useMemo(() => {
    const out: Record<string, Record<Area, { n: number; done: number }>> = {};
    for (const k of kitabs) {
      const entries = entriesFor(k.id);
      const terms = termItems(k.id);
      const tr = translationItems(entries);
      const qs = questionItems(k, entries);
      out[k.id] = {
        terms: { n: terms.length, done: terms.filter((t) => data.memorised?.[t.id]).length },
        translations: { n: tr.length, done: tr.filter((t) => t.prompt && data.grades[gradeKey(t.entry, t.prompt)]).length },
        questions: { n: qs.length, done: qs.filter((q) => data.grades[gradeKey(q.owner, q.prompt)]).length },
      };
    }
    return out;
  }, [kitabs, entriesFor, data]);

  const area = AREAS.find((a) => a.id === nav.area);
  const kitab = nav.kitabId ? kitabs.find((k) => k.id === nav.kitabId) : undefined;

  if (area && kitab) {
    const back = () => go({ area: area.id, kitabId: null });
    if (area.id === 'terms') return <TermsArea key={kitab.id} kitab={kitab} onBack={back} />;
    if (area.id === 'translations') return <TranslationsArea key={kitab.id} kitab={kitab} onBack={back} />;
    return <QuestionsArea key={kitab.id} kitab={kitab} onBack={back} />;
  }

  if (area) {
    const subjects = [...new Set(kitabs.map((k) => k.subject))];
    return (
      <div className="prep">
        <BackLink onClick={() => go({ area: null, kitabId: null })}>Exam Prep</BackLink>
        <header className="prep-head">
          <p className="paper-kicker">Exam Prep</p>
          <h1 className="lib-title">{area.title}</h1>
          <p className="small muted">Choose a book.</p>
        </header>
        {subjects.map((s) => (
          <section key={s} className="block prep-subject">
            <h2 className="h2"><Text>{s}</Text></h2>
            <ul className="prep-books">
              {kitabs
                .filter((k) => k.subject === s)
                .map((k) => (
                  <li key={k.id}>
                    <BookCard kitab={k} stat={stats[k.id]![area.id]} unit={area.unit} onClick={() => go({ area: area.id, kitabId: k.id })} />
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="prep">
      <header className="prep-head">
        <p className="paper-kicker">Exam Prep</p>
        <h1 className="lib-title">What do you want to practise?</h1>
      </header>
      <ul className="prep-areas">
        {AREAS.map((a) => {
          const n = Object.values(stats).reduce((x, s) => x + s[a.id].n, 0);
          const done = Object.values(stats).reduce((x, s) => x + s[a.id].done, 0);
          return (
            <li key={a.id}>
              <button className={'prep-area prep-area-' + a.id} onClick={() => go({ area: a.id, kitabId: null })}>
                <span className="prep-area-top">
                  <span className="prep-area-title">{a.title}</span>
                  <span className="arabic prep-area-ar" lang="ar">{a.titleAr}</span>
                </span>
                <span className="prep-area-blurb">{a.blurb}</span>
                <span className="prep-area-meta">
                  <span>
                    <b>{n}</b> {a.unit} · {done} {a.id === 'terms' ? 'memorised' : 'marked'}
                  </span>
                  <span className="bar"><span style={{ width: `${n ? (done / n) * 100 : 0}%` }} /></span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <section className="block">
        <h2 className="h2">Section papers</h2>
        <p className="small muted prep-papers-note">Each section’s full paper with its matn, marking scheme and Needs Revision queue.</p>
        <ul className="prep-books">
          {kitabs
            .filter((k) => entriesFor(k.id).length)
            .map((k) => (
              <li key={k.id}>
                <BookCard kitab={k} stat={{ n: entriesFor(k.id).length, done: 0 }} unit={k.entryLabel.toLowerCase() + 's'} plain onClick={() => onOpenPapers(k.id)} />
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}

function BookCard({ kitab, stat, unit, plain, onClick }: { kitab: Kitab; stat: { n: number; done: number }; unit: string; plain?: boolean; onClick: () => void }) {
  const empty = stat.n === 0;
  return (
    <button className={'prep-book' + (empty ? ' empty' : '')} onClick={onClick} disabled={empty}>
      <span className="prep-book-top">
        <span className="prep-book-title"><Text>{kitab.title}</Text></span>
        <span className="arabic prep-book-ar" lang="ar">{kitab.titleArabic}</span>
      </span>
      <span className="prep-book-meta">
        {empty ? (
          'Added with the notes'
        ) : (
          <>
            <span>
              <b>{stat.n}</b> {unit}
              {!plain && <> · {stat.done} done</>} · exam {countdownLabel(kitab.examDate).toLowerCase()}
            </span>
            {!plain && <span className="bar"><span style={{ width: `${(stat.done / stat.n) * 100}%` }} /></span>}
          </>
        )}
      </span>
    </button>
  );
}
