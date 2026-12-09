import { useMemo, useState } from 'react';
import type { Kitab } from '../../data/schema';
import { useContent } from '../../state/content';
import { gradeKey, useProgress } from '../../state/progress';
import Text from '../Text';
import { BackLink } from './ExamPrep';
import { QUESTION_TYPES, questionItems, type QuestionType } from './items';
import PromptCard, { promptLabel, promptMarks } from './PromptCard';

type Filter = 'all' | 'todo' | QuestionType;

/** Exam-style questions for one book: whole-syllabus questions first, then each section’s. */
export default function QuestionsArea({ kitab, onBack }: { kitab: Kitab; onBack: () => void }) {
  const { entriesFor } = useContent();
  const { data } = useProgress();
  const all = useMemo(() => questionItems(kitab, entriesFor(kitab.id)), [kitab, entriesFor]);
  const [filter, setFilter] = useState<Filter>('all');
  const [openId, setOpenId] = useState<string | null>(null);

  const gradeOf = (q: (typeof all)[number]) => data.grades[gradeKey(q.owner, q.prompt)];
  const list = all.filter((q) => (filter === 'all' ? true : filter === 'todo' ? !gradeOf(q) : q.type === filter));
  const at = openId ? list.findIndex((q) => q.id === openId) : -1;
  const open = (id: string | null) => {
    setOpenId(id);
    window.scrollTo({ top: 0 });
  };

  if (at >= 0) {
    const q = list[at]!;
    return (
      <div className="prep">
        <BackLink onClick={() => open(null)}>All questions</BackLink>
        <div className="fc-top">
          <span className="paper-kicker"><Text>{q.source}</Text></span>
          <span className="fc-count">{at + 1} / {list.length}</span>
        </div>
        <PromptCard
          key={q.id}
          owner={q.owner}
          prompt={q.prompt}
          num={`Q${at + 1}`}
          onNext={at < list.length - 1 ? () => open(list[at + 1]!.id) : undefined}
        />
        <div className="fc-nav">
          <button className="btn" onClick={() => open(list[at - 1]!.id)} disabled={at === 0}>Previous</button>
          <button className="btn" onClick={() => open(list[at + 1]!.id)} disabled={at === list.length - 1}>Next</button>
        </div>
      </div>
    );
  }

  const counts = (f: Filter) => all.filter((q) => (f === 'all' ? true : f === 'todo' ? !gradeOf(q) : q.type === f)).length;
  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'todo', label: 'Not attempted' },
    ...QUESTION_TYPES.filter((t) => counts(t.value) > 0),
  ];
  const sources = [...new Set(list.map((q) => q.source))];
  const marked = all.filter((q) => gradeOf(q)).length;

  return (
    <div className="prep">
      <BackLink onClick={onBack}>Exam-style Questions</BackLink>
      <header className="prep-head">
        <p className="paper-kicker">Exam-style Questions · {kitab.subject}</p>
        <p className="arabic prep-title-ar" lang="ar">{kitab.titleArabic}</p>
        <h1 className="lib-title"><Text>{kitab.title}</Text></h1>
        <p className="small muted">{all.length} questions · {marked} marked. Missed marking points go to Needs Revision.</p>
      </header>

      <div className="prep-chips" role="tablist" aria-label="Question type">
        {filters.map((f) => (
          <button
            key={f.value}
            role="tab"
            aria-selected={filter === f.value}
            className={'chip' + (filter === f.value ? ' on' : '')}
            onClick={() => setFilter(f.value)}
          >
            {f.label} · {counts(f.value)}
          </button>
        ))}
      </div>

      {list.length === 0 && <p className="small muted prep-none">Nothing left here — every question is marked.</p>}

      {sources.map((s) => (
        <section key={s} className="block">
          <h2 className="h2 prep-source"><Text>{s}</Text></h2>
          <ul className="prep-list">
            {list
              .filter((q) => q.source === s)
              .map((q) => {
                const g = gradeOf(q);
                return (
                  <li key={q.id}>
                    <button className="prep-row" onClick={() => open(q.id)}>
                      <span className="prep-row-top">
                        <span className={'tag tag-kind-' + q.prompt.kind}>{promptLabel(q.prompt)}</span>
                        <span className="small muted">{promptMarks(q.prompt)} marks</span>
                        {g && <span className={'tag ' + (g.missed.length ? 'tag-gold' : 'tag-emerald')}>{g.earned}/{g.total}</span>}
                      </span>
                      <span className="prep-row-q"><Text>{q.prompt.prompt}</Text></span>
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
