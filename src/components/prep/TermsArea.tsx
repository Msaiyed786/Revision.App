import { useEffect, useMemo, useState } from 'react';
import type { Kitab } from '../../data/schema';
import { useProgress } from '../../state/progress';
import Segmented from '../Segmented';
import Text from '../Text';
import { BackLink } from './ExamPrep';
import { termItems, type TermItem } from './items';

type Filter = 'all' | 'todo' | 'done';

/** Key Terms for one book: the full list with a memorised toggle, and flashcards. */
export default function TermsArea({ kitab, onBack }: { kitab: Kitab; onBack: () => void }) {
  const { data, setMemorised } = useProgress();
  const all = useMemo(() => termItems(kitab.id), [kitab.id]);
  const isDone = (t: TermItem) => !!data.memorised?.[t.id];
  const [filter, setFilter] = useState<Filter>('all');
  // Flashcards run over a fixed deck, so marking a card memorised does not reshuffle the “Not memorised” list under you.
  const [deck, setDeck] = useState<TermItem[] | null>(null);
  const [at, setAt] = useState(0);

  const done = all.filter(isDone).length;
  const list = filter === 'all' ? all : all.filter((t) => (filter === 'done' ? isDone(t) : !isDone(t)));
  const groups = [...new Set(list.map((t) => t.group))];

  const open = (cards: TermItem[], i: number) => {
    setDeck(cards);
    setAt(i);
    window.scrollTo({ top: 0 });
  };

  if (deck) {
    return (
      <Flashcards
        kitab={kitab}
        deck={deck}
        at={at}
        setAt={setAt}
        isDone={isDone}
        setMemorised={setMemorised}
        onClose={() => {
          setDeck(null);
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return (
    <div className="prep">
      <BackLink onClick={onBack}>Key Terms</BackLink>
      <header className="prep-head">
        <p className="paper-kicker">Key Terms · {kitab.subject}</p>
        <p className="arabic prep-title-ar" lang="ar">{kitab.titleArabic}</p>
        <h1 className="lib-title"><Text>{kitab.title}</Text></h1>
      </header>

      <section className="prep-progress">
        <div className="prep-progress-row">
          <span className="stat-n">{done}<small>/{all.length}</small></span>
          <span className="stat-l">memorised</span>
        </div>
        <span className="bar"><span style={{ width: `${all.length ? (done / all.length) * 100 : 0}%` }} /></span>
      </section>

      <div className="prep-tools">
        <Segmented<Filter>
          label="Show"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: 'All', tone: 'ink', badge: String(all.length) },
            { value: 'todo', label: 'Not memorised', tone: 'gold', badge: String(all.length - done) },
            { value: 'done', label: 'Memorised', tone: 'emerald', badge: String(done) },
          ]}
        />
        <div className="row-btns">
          <button className="btn btn-primary" disabled={!list.length} onClick={() => open(list, 0)}>
            Flashcards
          </button>
          <button className="btn" disabled={list.length < 2} onClick={() => open([...list].sort(() => Math.random() - 0.5), 0)}>
            Shuffle
          </button>
        </div>
      </div>

      {list.length === 0 && (
        <p className="small muted prep-none">{filter === 'todo' ? 'Everything is memorised — well done.' : 'Nothing marked memorised yet.'}</p>
      )}

      {groups.map((g) => (
        <section key={g} className="block">
          <h2 className="h2"><Text>{g}</Text></h2>
          <ul className="term-rows">
            {list
              .filter((t) => t.group === g)
              .map((t) => {
                const on = isDone(t);
                return (
                  <li key={t.id} className={'term-row' + (on ? ' done' : '')}>
                    <button className="term-open" onClick={() => open(list, list.indexOf(t))}>
                      <span className="term-name"><Text>{t.term}</Text></span>
                      <span className="arabic term-ar" lang="ar">{t.arabic}</span>
                    </button>
                    <button
                      className={'term-toggle' + (on ? ' on' : '')}
                      role="switch"
                      aria-checked={on}
                      aria-label={`${t.term}: ${on ? 'memorised' : 'not memorised'}`}
                      onClick={() => setMemorised(t.id, !on)}
                    >
                      <span className="term-toggle-box">
                        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
                      </span>
                      <span>{on ? 'Memorised' : 'Not yet'}</span>
                    </button>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Flashcards({
  kitab,
  deck,
  at,
  setAt,
  isDone,
  setMemorised,
  onClose,
}: {
  kitab: Kitab;
  deck: TermItem[];
  at: number;
  setAt: (i: number) => void;
  isDone: (t: TermItem) => boolean;
  setMemorised: (id: string, on: boolean) => void;
  onClose: () => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const card = deck[at]!;
  const on = isDone(card);
  const go = (i: number) => {
    setFlipped(false);
    setAt(Math.max(0, Math.min(deck.length - 1, i)));
  };
  const mark = (v: boolean) => {
    setMemorised(card.id, v);
    if (at < deck.length - 1) go(at + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') go(at + 1);
      else if (e.key === 'ArrowLeft') go(at - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="prep">
      <BackLink onClick={onClose}>All terms</BackLink>
      <div className="fc-top">
        <span className="paper-kicker"><Text>{kitab.title}</Text> · <Text>{card.group}</Text></span>
        <span className="fc-count">{at + 1} / {deck.length}</span>
      </div>
      <span className="bar fc-bar"><span style={{ width: `${((at + 1) / deck.length) * 100}%` }} /></span>

      <button
        className={'fc' + (flipped ? ' flipped' : '') + (on ? ' done' : '')}
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? 'Show the key word' : 'Show the meaning'}
        key={card.id}
      >
        <span className="fc-inner">
          <span className="fc-face fc-front">
            {on && <span className="fc-badge">Memorised</span>}
            <span className="arabic fc-ar" lang="ar">{card.arabic}</span>
            <span className="fc-term"><Text>{card.term}</Text></span>
            <span className="fc-hint">Tap to see the meaning</span>
          </span>
          <span className="fc-face fc-back">
            <span className="fc-back-term"><Text>{card.term}</Text> <span className="arabic" lang="ar">{card.arabic}</span></span>
            <span className="fc-meaning"><Text>{card.meaning}</Text></span>
            {card.note && <span className="fc-note"><Text>{card.note}</Text></span>}
            <span className="fc-hint">Tap to flip back</span>
          </span>
        </span>
      </button>

      <div className="fc-actions">
        <button className={'btn' + (!on ? ' btn-gold' : '')} onClick={() => mark(false)}>Not memorised</button>
        <button className={'btn' + (on ? ' btn-primary' : '')} onClick={() => mark(true)}>Memorised ✓</button>
      </div>
      <div className="fc-nav">
        <button className="icon-btn" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous card">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <span className="small muted">Tap the card to flip · arrows to move</span>
        <button className="icon-btn" onClick={() => go(at + 1)} disabled={at === deck.length - 1} aria-label="Next card">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      {at === deck.length - 1 && (
        <p className="note note-emerald fc-end">
          End of the deck — {deck.filter(isDone).length}/{deck.length} memorised.{' '}
          <button className="link-btn" onClick={() => go(0)}>Start again</button>
        </p>
      )}
    </div>
  );
}
