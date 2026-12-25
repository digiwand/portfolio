import { describe, expect, it } from 'vitest';

import {
  choosesOption, isTypeaheadKey, matchIndex, moveIndex, opensList, optionId,
} from 'lib/listbox';

const TIMELINES = ['In the next month', 'In 1 to 3 months', 'Just exploring'];
const plain = (key: string) => ({
  key, altKey: false, ctrlKey: false, metaKey: false,
});

describe('moveIndex', () => {
  it.each([
    ['ArrowDown', 0, 1],
    ['ArrowDown', 2, 2],
    ['ArrowUp', 1, 0],
    ['ArrowUp', 0, 0],
    ['Home', 2, 0],
    ['End', 0, 2],
    ['PageUp', 2, 0],
    ['PageDown', 0, 2],
  ])('%s from %i goes to %i, clamped to the list', (key, from, to) => {
    expect(moveIndex(key, from, 3)).toBe(to);
  });

  it('ignores keys that do not navigate, and empty lists', () => {
    expect(moveIndex('a', 0, 3)).toBeNull();
    expect(moveIndex('ArrowDown', 0, 0)).toBeNull();
  });
});

describe('key roles', () => {
  it('opens on arrows, Enter and Space', () => {
    ['ArrowDown', 'ArrowUp', 'Enter', ' '].forEach((key) => expect(opensList(key)).toBe(true));
    expect(opensList('Escape')).toBe(false);
  });

  it('chooses on Enter and Space only', () => {
    expect(choosesOption('Enter')).toBe(true);
    expect(choosesOption(' ')).toBe(true);
    expect(choosesOption('Tab')).toBe(false);
  });

  it('treats single printable characters as type-ahead, but not Space or shortcuts', () => {
    expect(isTypeaheadKey(plain('j'))).toBe(true);
    expect(isTypeaheadKey(plain('1'))).toBe(true);
    expect(isTypeaheadKey(plain(' '))).toBe(false);
    expect(isTypeaheadKey(plain('ArrowDown'))).toBe(false);
    expect(isTypeaheadKey({ ...plain('j'), metaKey: true })).toBe(false);
    expect(isTypeaheadKey({ ...plain('j'), ctrlKey: true })).toBe(false);
  });
});

describe('matchIndex', () => {
  it('finds the first label starting with the query, ignoring case', () => {
    expect(matchIndex(TIMELINES, 'J', 0)).toBe(2);
    expect(matchIndex(TIMELINES, 'in 1', 0)).toBe(1);
  });

  it('cycles through labels that share a repeated first letter', () => {
    expect(matchIndex(TIMELINES, 'i', 0)).toBe(1);
    expect(matchIndex(TIMELINES, 'ii', 1)).toBe(0);
  });

  it('returns -1 when nothing matches or the query is empty', () => {
    expect(matchIndex(TIMELINES, 'z', 0)).toBe(-1);
    expect(matchIndex(TIMELINES, '', 0)).toBe(-1);
    expect(matchIndex([], 'a', 0)).toBe(-1);
  });
});

it('builds stable option ids', () => {
  expect(optionId('timeline-list', 2)).toBe('timeline-list-option-2');
});
