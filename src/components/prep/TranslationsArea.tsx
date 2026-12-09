import { useMemo, useState } from 'react';
import type { Kitab } from '../../data/schema';
import { stripHarakat } from '../../lib/arabic';
import { load, save } from '../../lib/storage';
import { useContent } from '../../state/content';
import { gradeKey, useProgress } from '../../state/progress';
import Text from '../Text';
import { BackLink } from './ExamPrep';
import { translationItems } from './items';
import PromptCard from './PromptCard';

/** Translations for one book: pick a passage, translate it on the scratchpad, reveal and self-grade. */
export default function TranslationsArea({ kitab, onBack }: { kitab: Kitab; onBack: () => void }) {
  const { entriesFor } = useContent();
  const { data } = useProgress();
  const items = useMemo(() => translationItems(entriesFor(kitab.id)), [entriesFor, kitab.id]);
  const [at, setAt] = useState<number | null>(null);
  const [harakat, setHarakat] = useState(() => load('examHarakat', true));

  const gradeOf = (i: number) => {
    const t = items[i]!;
    return t.prompt ? data.grades[gradeKey(t.entry, t.prompt)] : undefined;
  };
  const pick = (i: number | null) => {
    setAt(i);
    window.scrollTo({ top: 0 });
  };

  if (at !== null && items[at]) {
    const t = items[at]!;
    return (
      <div className="prep">
        <BackLink onClick={() => pick(null)}>All passages</BackLink>
        <div className="fc-top">
          <span className="paper-kicker">
            {kitab.entryLabel} {t.entry.position} · {t.type === 'excerpt' ? 'Exam excerpt' : 'Full passage'}
          </span>
          <span className="fc-count">{at + 1} / {items.length}</span>
        </div>
        <h1 className="prep-q-title"><Text>{t.entry.title}</Text></h1>
        <div className="paper-tools">
          <button
            className={'switch' + (!harakat ? ' on' : '')}
            aria-pressed={!harakat}
            onClick={() =>
              setHarakat((v) => {
                save('examHarakat', !v);
                return !v;
              })
            }
          >
            <span className="switch-track"><span className="switch-thumb" /></span>
            Exam conditions — hide ḥarakāt
          </button>
        </div>
        <PromptCard
          key={t.id}
          owner={t.entry}
          prompt={t.prompt!}
          num={`T${at + 1}`}
          padOpen
          revealLabel="Reveal translation"
          body={
            <p className="arabic paper-matn prep-matn" lang="ar" dir="rtl">
              {harakat ? t.arabic : stripHarakat(t.arabic)}
            </p>
          }
          onNext={at < items.length - 1 ? () => pick(at + 1) : undefined}
        />
        <div className="fc-nav">
          <button className="btn" onClick={() => pick(at - 1)} disabled={at === 0}>Previous</button>
          <button className="btn" onClick={() => pick(at + 1)} disabled={at === items.length - 1}>Next</button>
        </div>
      </div>
    );
  }

  const sections = [...new Set(items.map((t) => t.entry.id))];
  const marked = items.filter((_, i) => gradeOf(i)).length;

  return (
    <div className="prep">
      <BackLink onClick={onBack}>Translations</BackLink>
      <header className="prep-head">
        <p className="paper-kicker">Translations · {kitab.subject}</p>
        <p className="arabic prep-title-ar" lang="ar">{kitab.titleArabic}</p>
        <h1 className="lib-title"><Text>{kitab.title}</Text></h1>
        <p className="small muted">
          {items.length} passages · {marked} marked. Write your translation on the scratchpad, then reveal the model answer and tick what you got.
        </p>
      </header>
      {sections.map((id) => {
        const rows = items.map((t, i) => ({ t, i })).filter(({ t }) => t.entry.id === id);
        const e = rows[0]!.t.entry;
        return (
          <section key={id} className="block">
            <h2 className="h2">
              <span className="badge-gold">{kitab.entryLabel} {e.position}</span> <Text>{e.title}</Text>
            </h2>
            <ul className="prep-list">
              {rows.map(({ t, i }) => {
                const g = gradeOf(i);
                return (
                  <li key={t.id}>
                    <button className="prep-row" onClick={() => pick(i)}>
                      <span className="prep-row-top">
                        <span className="tag">{t.type === 'excerpt' ? 'Exam excerpt' : 'Full passage'}</span>
                        {g && <span className={'tag ' + (g.missed.length ? 'tag-gold' : 'tag-emerald')}>{g.earned}/{g.total}</span>}
                      </span>
                      <span className="arabic prep-row-ar" lang="ar" dir="rtl">{t.arabic}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
