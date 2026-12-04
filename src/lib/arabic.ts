/** Remove ḥarakāt, shaddah, sukūn, tanwīn and dagger alif — keeps letters and hamzah seats. */
export function stripHarakat(s: string): string {
  return s.replace(/[ً-ْٰـ]/g, '');
}

/**
 * Split `context` around the first whole-word occurrence of `target`
 * (so مَا is not matched inside إِنَّمَا). Falls back to any occurrence.
 */
export function splitAround(context: string, target: string): [string, string, string] {
  const edge = (ch: string | undefined) => ch === undefined || /[\s،,.:؟?«»"]/.test(ch);
  let i = context.indexOf(target);
  let first = i;
  while (i >= 0 && !(edge(context[i - 1]) && edge(context[i + target.length]))) {
    i = context.indexOf(target, i + 1);
  }
  if (i < 0) i = first;
  if (i < 0) return [context, '', ''];
  return [context.slice(0, i), target, context.slice(i + target.length)];
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
