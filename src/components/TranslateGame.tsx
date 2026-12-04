import { useMemo, useState } from 'react';
import type { Entry, Kitab, TranslationRound } from '../data/schema';
import { shuffle } from '../lib/arabic';
import { useProgress } from '../state/progress';
import Text from './Text';

interface Props {
  entry: Entry;
  kitab: Kitab;
  count: number;
  index: number;
  onPick: (i: number) => void;
}

type Step = 'order' | 'build' | 'done';
interface Tile {
  key: string;
  text: string;
  /** chunk id, or null for a decoy */
  chunk: string | null;
}

function tilesFor(r: TranslationRound): Tile[] {
  return shuffle([
    ...r.chunks.map((c) => ({ key: c.id, text: c.english, chunk: c.id })),
    ...r.decoys.map((d, i) => ({ key: 'x' + i, text: d, chunk: null })),
  ]);
}

export default function TranslateGame({ entry, kitab, count, index, onPick }: Props) {
  const { data, setStreak: saveStreak, finishPlay } = useProgress();
  const hadith = entry;
  const rounds = entry.translationRounds;
  const [ri, setRi] = useState(0);
  const [step, setStep] = useState<Step>('order');
  const [order, setOrder] = useState<string[]>([]);
  const [orderChecked, setOrderChecked] = useState(false);
  const [slots, setSlots] = useState<(Tile | null)[]>([]);
  const [buildChecked, setBuildChecked] = useState(false);
  const [roundClean, setRoundClean] = useState(true);
  const [perfect, setPerfect] = useState(0);
  // Streak carries across entries and sessions (saved with progress).
  const [streak, setStreakLocal] = useState(data.game.currentStreak);
  const best = data.game.bestStreak;
  const setStreak = (v: number) => {
    setStreakLocal(v);
    saveStreak(v);
  };
  const [finished, setFinished] = useState(false);

  const round = rounds[ri];
  const n = round?.chunks.length ?? 0;
  const tiles = useMemo(() => (round ? tilesFor(round) : []), [round]);
  const byId = (id: string) => round.chunks.find((c) => c.id === id)!;

  const orderOk = orderChecked && order.every((id, i) => id === round.englishOrder[i]);
  const buildOk = buildChecked && slots.every((t, i) => t?.chunk === round.englishOrder[i]);

  /* ---- Step A ---- */
  /** Tap a phrase in the pool → it snaps into the next numbered slot. */
  const placeChunk = (id: string) => {
    if (orderChecked) return;
    setOrder((o) => (o.includes(id) || o.length >= n ? o : [...o, id]));
  };
  /** Tap a filled slot → the phrase returns to the pool; later slots close the gap. */
  const removeAt = (i: number) => {
    if (orderChecked) return;
    setOrder((o) => o.filter((_, k) => k !== i));
  };
  const checkOrder = () => {
    setOrderChecked(true);
    const ok = order.every((id, i) => id === round.englishOrder[i]);
    if (!ok) setRoundClean(false);
  };
  const toBuild = () => {
    setStep('build');
    setSlots(Array(n).fill(null));
  };

  /* ---- Step B ---- */
  const placeTile = (t: Tile) => {
    if (buildChecked) return;
    setSlots((s) => {
      if (s.some((x) => x?.key === t.key)) return s;
      const i = s.findIndex((x) => x === null);
      if (i < 0) return s;
      const next = s.slice();
      next[i] = t;
      return next;
    });
  };
  const clearSlot = (i: number) => {
    if (buildChecked) return;
    setSlots((s) => {
      const next = s.slice();
      next[i] = null;
      return next;
    });
  };
  const checkBuild = () => {
    setBuildChecked(true);
    const ok = slots.every((t, i) => t?.chunk === round.englishOrder[i]);
    const clean = roundClean && ok;
    if (!ok) setRoundClean(false);
    if (clean) {
      setPerfect((p) => p + 1);
      const v = streak + 1;
      setStreak(v);
      
    } else setStreak(0);
  };

  const nextRound = () => {
    if (ri + 1 >= rounds.length) {
      finishPlay(entry, perfect, rounds.length);
      setFinished(true);
      return;
    }
    setRi(ri + 1);
    setStep('order');
    setOrder([]);
    setOrderChecked(false);
    setSlots([]);
    setBuildChecked(false);
    setRoundClean(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const replay = () => {
    setRi(0);
    setStep('order');
    setOrder([]);
    setOrderChecked(false);
    setSlots([]);
    setBuildChecked(false);
    setRoundClean(true);
    setPerfect(0);
    setFinished(false);
  };

  return (
    <div className="game">
      <header className="game-head">
        <div>
          <p className="paper-kicker"><span className="badge-gold">{kitab.entryLabel} {entry.position}</span> Translate Game</p>
          <h1 className="paper-title">
            <Text>{hadith.title}</Text>
          </h1>
        </div>
        <div className="streak" aria-live="polite">
          <span className={'streak-n' + (streak > 0 ? ' hot' : '')} key={streak}>{streak}</span>
          <span className="streak-l">streak · best {best}</span>
        </div>
      </header>

      <ol className="dots" aria-label="Rounds">
        {rounds.map((r, i) => (
          <li key={r.id} className={i < ri || finished ? 'past' : i === ri ? 'now' : ''} />
        ))}
      </ol>

      {rounds.length === 0 ? (
        <div className="card empty"><p>No translation rounds for this {kitab.entryLabel.toLowerCase()} yet.</p></div>
      ) : finished ? (
        <section className="card summary">
          <p className="summary-kicker">{kitab.entryLabel} {entry.position} complete</p>
          <p className="summary-score">
            {perfect}
            <span>/{rounds.length}</span>
          </p>
          <p className="muted center">sentences translated perfectly first time</p>
          <div className="row-btns">
            <button className="btn" onClick={replay}>Play again</button>
            {index < count - 1 ? (
              <button className="btn btn-primary" onClick={() => onPick(index + 1)}>Next {kitab.entryLabel.toLowerCase()}</button>
            ) : (
              <button className="btn btn-primary" onClick={() => onPick(0)}>Back to {kitab.entryLabel.toLowerCase()} 1</button>
            )}
          </div>
        </section>
      ) : (
        <section className="card round" key={round.id}>
          <div className="round-steps">
            <span className={'rstep' + (step === 'order' ? ' now' : ' past')}><b>A</b> Order</span>
            <span className="rstep-line" />
            <span className={'rstep' + (step === 'build' ? ' now' : '')}><b>B</b> Build</span>
            <span className="round-count">{ri + 1} / {rounds.length}</span>
          </div>

          {step === 'order' && (
            <>
              <p className="round-instr">Tap the Arabic phrases in the order they come in natural English. Tap a slot to take a phrase back.</p>
              <div className="order-slots" aria-label="English order">
                {Array.from({ length: n }, (_, i) => {
                  const id = order[i];
                  const want = id ? round.englishOrder.indexOf(id) : -1;
                  const st = !id ? ' empty' : orderChecked ? (want === i ? ' right' : ' wrong') : ' filled';
                  const isNext = !orderChecked && i === order.length;
                  return (
                    <button
                      key={i + ':' + (id ?? '')}
                      className={'oslot' + st + (isNext ? ' next' : '')}
                      onClick={() => id && removeAt(i)}
                      disabled={!id || orderChecked}
                      aria-label={id ? `Slot ${i + 1}: ${byId(id).english}. Tap to remove.` : `Slot ${i + 1}, empty`}
                    >
                      <span className="oslot-n">{i + 1}</span>
                      {id ? (
                        <span className="arabic oslot-ar" lang="ar">{byId(id).arabic}</span>
                      ) : (
                        <span className="oslot-empty">{isNext ? 'next' : ''}</span>
                      )}
                      {id && !orderChecked && <span className="oslot-x" aria-hidden="true">×</span>}
                      {orderChecked && id && want !== i && <span className="oslot-want">belongs in {want + 1}</span>}
                    </button>
                  );
                })}
              </div>

              {!orderChecked && (
                <div className="pool" dir="rtl" aria-label="Arabic phrases">
                  {round.chunks.map((c) => {
                    const used = order.includes(c.id);
                    return used ? (
                      <span key={c.id} className="chunk ghost" aria-hidden="true">
                        <span className="arabic chunk-ar" lang="ar">{c.arabic}</span>
                      </span>
                    ) : (
                      <button key={c.id} className="chunk" onClick={() => placeChunk(c.id)}>
                        <span className="arabic chunk-ar" lang="ar">{c.arabic}</span>
                      </button>
                    );
                  })}
                </div>
              )}
              {!orderChecked && order.length > 0 && (
                <p className="undo-row">
                  <button className="link-btn subtle" onClick={() => removeAt(order.length - 1)}>Undo last</button>
                  <button className="link-btn subtle" onClick={() => setOrder([])}>Clear</button>
                </p>
              )}

              {!orderChecked ? (
                <button className="btn btn-primary btn-block" disabled={order.length < n} onClick={checkOrder}>
                  Check order
                </button>
              ) : (
                <div className="verdict-wrap">
                  <p className={'note ' + (orderOk ? 'note-emerald' : 'note-red')}>
                    {orderOk ? 'Order is right.' : 'Out of order — each red slot shows where its phrase belongs.'}
                  </p>
                  {round.note && <p className="small muted note-plain"><Text>{round.note}</Text></p>}
                  <button className="btn btn-primary btn-block" onClick={toBuild}>Build the translation</button>
                </div>
              )}
            </>
          )}

          {step === 'build' && (
            <>
              <p className="round-instr">Tap the English tiles to build the translation. Two tiles are decoys.</p>
              <div className="slots">
                {round.englishOrder.map((cid, i) => {
                  const t = slots[i];
                  const st = buildChecked ? (t?.chunk === cid ? ' right' : ' wrong') : t ? ' filled' : '';
                  return (
                    <button key={i} className={'slot' + st} onClick={() => clearSlot(i)} disabled={buildChecked || !t}>
                      <span className="arabic slot-ar" lang="ar">{byId(cid).arabic}</span>
                      <span className="slot-en">{t ? <Text>{t.text}</Text> : <span className="slot-empty">tap a tile</span>}</span>
                      {buildChecked && t?.chunk !== cid && (
                        <span className="slot-fix">
                          {t?.chunk === null ? 'Decoy · ' : ''}<Text>{byId(cid).english}</Text>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {!buildChecked && (
                <div className="tiles">
                  {tiles.map((t) => {
                    const used = slots.some((s) => s?.key === t.key);
                    return (
                      <button key={t.key} className={'tile' + (used ? ' used' : '')} onClick={() => placeTile(t)} disabled={used}>
                        <Text>{t.text}</Text>
                      </button>
                    );
                  })}
                </div>
              )}

              {!buildChecked ? (
                <button className="btn btn-primary btn-block" disabled={slots.some((s) => !s)} onClick={checkBuild}>
                  Check translation
                </button>
              ) : (
                <div className="verdict-wrap">
                  <p className={'note ' + (buildOk ? 'note-emerald' : 'note-red')}>
                    {buildOk ? (roundClean ? 'Perfect round.' : 'Translation right — order needed a fix.') : 'Some phrases were mistranslated.'}
                  </p>
                  <p className="assembled">
                    <Text>{round.englishOrder.map((id) => byId(id).english).join(' ')}</Text>
                  </p>
                  <button className="btn btn-primary btn-block" onClick={nextRound}>
                    {ri + 1 < rounds.length ? 'Next sentence' : `Finish ${kitab.entryLabel.toLowerCase()}`}
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}
