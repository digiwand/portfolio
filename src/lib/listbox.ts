/**
 * Pure helpers for a single-select listbox, following the WAI-ARIA "select-only combobox" pattern.
 * They hold no state and touch no DOM, so the component stays thin and these stay easy to test.
 */

/** Keys that move the active option while the list is open. */
const MOVES: Record<string, (current: number, last: number) => number> = {
  ArrowDown: (current, last) => Math.min(current + 1, last),
  ArrowUp: (current) => Math.max(current - 1, 0),
  Home: () => 0,
  End: (_current, last) => last,
  PageDown: (_current, last) => last,
  PageUp: () => 0,
};

/** The index a navigation key moves to, or null when the key doesn't navigate. */
export function moveIndex(key: string, current: number, count: number): number | null {
  const move = MOVES[key];
  if (!move || count === 0) return null;
  return move(current, count - 1);
}

/** Keys that open a closed list. */
export function opensList(key: string): boolean {
  return key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === ' ';
}

/** Keys that choose the active option in an open list. */
export function choosesOption(key: string): boolean {
  return key === 'Enter' || key === ' ';
}

/** A single printable character, which starts or extends a type-ahead search. */
export function isTypeaheadKey(event: { key: string; altKey: boolean; ctrlKey: boolean; metaKey: boolean }): boolean {
  return event.key.length === 1 && event.key !== ' ' && !event.altKey && !event.ctrlKey && !event.metaKey;
}

/**
 * The first option after `from` whose label starts with `query`, wrapping around; `from` itself is checked last.
 * Returns -1 when nothing matches. A repeated single letter ("ttt") cycles through options starting with it.
 */
export function matchIndex(labels: readonly string[], query: string, from: number): number {
  if (!query || labels.length === 0) return -1;
  const needle = query.toLowerCase();
  const repeatsOneLetter = [...needle].every((char) => char === needle[0]);
  const prefix = repeatsOneLetter ? needle[0] : needle;
  const start = repeatsOneLetter ? from + 1 : from;
  const order = labels.map((_, offset) => (start + offset) % labels.length);
  return order.find((index) => labels[index].toLowerCase().startsWith(prefix)) ?? -1;
}

/** Stable DOM id for an option, used by aria-activedescendant. */
export function optionId(listId: string, index: number): string {
  return `${listId}-option-${index}`;
}
