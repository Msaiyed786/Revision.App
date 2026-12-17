import { useState } from 'react';
import type { Entry, Kitab, MadhhabRuling, ReadingLine } from '../data/schema';
import { stripHarakat } from '../lib/arabic';
import { load, save } from '../lib/storage';
import Segmented from './Segmented';
import Text from './Text';

type MadhhabTab = 'hanafi' | 'shafii' | 'others';
type RuleTab = 'rule' | 'examples' | 'definitions';

function RulingBody({ r }: { r: MadhhabRuling }) {
  return (
    <div className="ruling">
      <p className="ruling-summary"><Text>{r.summary}</Text></p>
      {r.reading && (
        <div className="ruling-reading">
          <span className="label">Reading of the text</span>
          <p><Text>{r.reading}</Text></p>
        </div>
      )}
      {r.rulings.length > 0 && (
        <ul className="points">
          {r.rulings.map((x, i) => (
            <li key={i}><Text>{x}</Text></li>
          ))}
        </ul>
      )}
      {r.references && r.references.length > 0 && (
        <p className="refs">
          <span className="label">Cite</span> <Text>{r.references.join(' · ')}</Text>
        </p>
      )}
    </div>
  );
}

function ReadingCard({ line, n, ar, hideEn }: { line: ReadingLine; n: number; ar: (s: string) => string; hideEn: boolean }) {
  const [shown, setShown] = useState(false);
  const hasWhy = !!(line.why?.length || line.vocab?.length);
  return (
    <li className="rd-line">
      <div className="rd-top">
        <span className="rd-n">{n}</span>
        {line.speaker && <span className="arabic rd-speaker" lang="ar" dir="rtl">{line.speaker}</span>}
      </div>
      <p className="arabic rd-ar" lang="ar" dir="rtl">{ar(line.arabic)}</p>
      {hideEn && !shown ? (
        <button className="link-btn rd-reveal" onClick={() => setShown(true)}>Show translation</button>
      ) : (
        <p className="rd-en"><Text>{line.english}</Text></p>
      )}
      {hasWhy && (
        <details className="rd-why">
          <summary>Why these ḥarakāt{line.vocab?.length ? ' · vocab' : ''}</summary>
          {line.why && line.why.length > 0 && (
            <ul className="points">
              {line.why.map((w, i) => (
                <li key={i}><Text>{w}</Text></li>
              ))}
            </ul>
          )}
          {line.vocab && line.vocab.length > 0 && (
            <p className="rd-vocab"><Text>{line.vocab.join(' · ')}</Text></p>
          )}
        </details>
      )}
    </li>
  );
}

function Empty({ what }: { what: string }) {
  return <p className="muted small">No {what} added for this entry yet.</p>;
}

export default function StudyView({ entry, kitab }: { entry: Entry; kitab: Kitab }) {
  const [mtab, setMtab] = useState<MadhhabTab>('hanafi');
  const [rtab, setRtab] = useState<RuleTab>('rule');
  const [harakat, setHarakat] = useState(() => load('harakat', true));
  const [large, setLarge] = useState(() => load('largeArabic', false));
  const [hideEn, setHideEn] = useState(() => load('readingHideEnglish', false));
  const ns = entry.narratorAndSource;
  const ar = (s: string) => (harakat ? s : stripHarakat(s));

  const toggle = (key: string, set: (f: (v: boolean) => boolean) => void) => () =>
    set((v) => {
      save(key, !v);
      return !v;
    });

  const hasReading = !!entry.reading?.length;
  const notesBlock = entry.explanation.length > 0 && (
        <section className="block">
          <h2 className="h2">{hasReading ? 'Understand it first' : 'Explanation & notes'}</h2>
          {entry.explanation.map((s, i) => (
            <details key={s.heading + i} className="fold" open={hasReading || !entry.arabic || i === 0}>
              <summary>{s.heading}</summary>
              <ul className="points">
                {s.points.map((p, j) => (
                  <li key={j}><Text>{p}</Text></li>
                ))}
              </ul>
            </details>
          ))}
        </section>
  );

  return (
    <article className="study">
      <header className="study-head">
        <p className="kicker">
          <span className="badge-gold">{kitab.entryLabel} {entry.position}</span>
          {entry.pageRef && <span className="page-ref">{entry.pageRef}</span>}
          <Text>{entry.topic}</Text>
        </p>
        {entry.titleArabic && <p className="arabic title-ar" lang="ar" dir="rtl">{entry.titleArabic}</p>}
        <h1><Text>{entry.title || 'Untitled'}</Text></h1>
      </header>

      {entry.arabic && (
        <section className="matn" aria-label="Arabic text">
          <div className="matn-tools">
            <button className={'chip' + (harakat ? ' on' : '')} onClick={toggle('harakat', setHarakat)} aria-pressed={harakat}>
              Ḥarakāt
            </button>
            <button className={'chip' + (large ? ' on' : '')} onClick={toggle('largeArabic', setLarge)} aria-pressed={large}>
              Large text
            </button>
          </div>
          <p className={'arabic matn-text' + (large ? ' lg' : '')} lang="ar" dir="rtl">{ar(entry.arabic)}</p>
          {ns?.sourceArabic && <p className="arabic source-ar" lang="ar" dir="rtl">{ar(ns.sourceArabic)}</p>}
        </section>
      )}

      {hasReading && notesBlock}

      {entry.reading && entry.reading.length > 0 && (
        <section className="block reading" aria-label="Read and translate">
          <div className="rd-head">
            <h2 className="h2">Read &amp; translate</h2>
            <button className={'chip' + (hideEn ? ' on' : '')} onClick={toggle('readingHideEnglish', setHideEn)} aria-pressed={hideEn}>
              Test me
            </button>
          </div>
          <p className="muted small">
            {entry.reading!.some((l) => l.why?.length)
              ? 'Read each line aloud with every ending, then say it in English. Open “Why these ḥarakāt” to check the reason for each ending.'
              : 'Read each line aloud, then say what it means. Use “Test me” to hide the English.'}
          </p>
          <ol className="rd-list">
            {entry.reading.map((l, i) => (
              <ReadingCard key={i + (hideEn ? 'h' : 's')} line={l} n={i + 1} ar={ar} hideEn={hideEn} />
            ))}
          </ol>
        </section>
      )}

      {entry.translation && (
        <section className="block">
          <h2 className="h2">Translation</h2>
          <p className="translation"><Text>{entry.translation}</Text></p>
        </section>
      )}

      {ns && (
        <section className="block">
          <dl className="facts">
            <div>
              <dt>Narrator</dt>
              <dd>
                <Text>{ns.narratorEnglish}</Text>
                {ns.narratorArabic && <span className="arabic inline-ar" lang="ar" dir="rtl">{ns.narratorArabic}</span>}
              </dd>
            </div>
            <div>
              <dt>Source</dt>
              <dd><Text>{ns.sourceEnglish}</Text></dd>
            </div>
            {ns.grading && (
              <div>
                <dt>Chain</dt>
                <dd><Text>{ns.grading}</Text></dd>
              </div>
            )}
          </dl>
        </section>
      )}

      {!hasReading && notesBlock}

      {kitab.tabStyle === 'madhhab' ? (
        <section className="block">
          <h2 className="h2">Rulings</h2>
          <Segmented<MadhhabTab>
            label="Madhhab"
            value={mtab}
            onChange={setMtab}
            options={[
              { value: 'hanafi', label: 'Ḥanafī', tone: 'emerald' },
              { value: 'shafii', label: 'Shāfiʿī', tone: 'gold' },
              { value: 'others', label: 'Other madhhabs', tone: 'ink' },
            ]}
          />
          <div className={'tabpanel tab-' + mtab} role="tabpanel" key={mtab}>
            {!entry.madhhab ? (
              <Empty what="rulings" />
            ) : mtab === 'hanafi' ? (
              <RulingBody r={entry.madhhab.hanafi} />
            ) : mtab === 'shafii' ? (
              <RulingBody r={entry.madhhab.shafii} />
            ) : entry.madhhab.others.length === 0 ? (
              <Empty what="other madhhab positions" />
            ) : (
              <div className="schools">
                {entry.madhhab.others.map((m, i) => (
                  <div key={m.school + i} className="school">
                    <h3><Text>{m.school}</Text></h3>
                    <RulingBody r={m} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        <section className="block">
          <h2 className="h2">Rules</h2>
          <Segmented<RuleTab>
            label="Rule sections"
            value={rtab}
            onChange={setRtab}
            options={[
              { value: 'rule', label: 'Core rule', tone: 'emerald' },
              { value: 'examples', label: 'Examples', tone: 'gold' },
              { value: 'definitions', label: 'Key definitions', tone: 'ink' },
            ]}
          />
          <div className={'tabpanel tab-' + (rtab === 'rule' ? 'hanafi' : rtab === 'examples' ? 'shafii' : 'others')} role="tabpanel" key={rtab}>
            {rtab === 'rule' &&
              (entry.rules?.coreRule.length ? (
                <div className="schools">
                  {entry.rules.coreRule.map((s, i) => (
                    <div key={s.heading + i} className="school">
                      <h3><Text>{s.heading}</Text></h3>
                      <ul className="points">
                        {s.points.map((p, j) => (
                          <li key={j}><Text>{p}</Text></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <Empty what="core rule" />
              ))}
            {rtab === 'examples' &&
              (entry.rules?.examples.length ? (
                <ul className="examples">
                  {entry.rules.examples.map((x, i) => (
                    <li key={i} className="example">
                      <p className="arabic example-ar" lang="ar" dir="rtl">{ar(x.arabic)}</p>
                      {x.english && <p className="example-en"><Text>{x.english}</Text></p>}
                      {x.note && <p className="example-note"><Text>{x.note}</Text></p>}
                    </li>
                  ))}
                </ul>
              ) : (
                <Empty what="examples" />
              ))}
            {rtab === 'definitions' &&
              (entry.rules?.definitions.length ? (
                <dl className="defs">
                  {entry.rules.definitions.map((d, i) => (
                    <div key={d.term + i}>
                      <dt>
                        <Text>{d.term}</Text>
                        {d.termArabic && <span className="arabic def-ar" lang="ar">{d.termArabic}</span>}
                      </dt>
                      <dd><Text>{d.definition}</Text></dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <Empty what="definitions" />
              ))}
          </div>
        </section>
      )}
    </article>
  );
}
