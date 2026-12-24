import {
  useEffect, useId, useRef, useState, type KeyboardEvent,
} from 'react';

import { IconCheck, IconChevronDown } from 'components/site/icons';
import {
  choosesOption, isTypeaheadKey, matchIndex, moveIndex, opensList, optionId,
} from 'lib/listbox';

const TYPEAHEAD_RESET_MS = 500;

type GlassSelectProps<T extends string> = {
  /** Id for the trigger button, so an external <label htmlFor> points at it. */
  id: string;
  /** Id of the visible label element. */
  labelId: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
};

/**
 * A single-select dropdown in the site's glass style. It is a button with role="combobox" that owns a
 * listbox, per the WAI-ARIA select-only combobox pattern: focus stays on the button and the active
 * option is announced through aria-activedescendant. Keyboard: arrows, Home/End, Enter/Space, Escape,
 * Tab, and type-ahead.
 */
function GlassSelect<T extends string>({
  id, labelId, options, value, onChange,
}: GlassSelectProps<T>) {
  const listId = `${useId()}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ query: '', timer: 0 });
  const [isOpen, setIsOpen] = useState(false);
  const selectedIndex = Math.max(options.indexOf(value), 0);
  const [activeIndex, setActiveIndex] = useState(selectedIndex);

  const open = () => {
    setActiveIndex(selectedIndex);
    setIsOpen(true);
  };
  const close = () => setIsOpen(false);
  const choose = (index: number) => {
    onChange(options[index]);
    close();
  };

  // Close when a press lands anywhere outside the control.
  useEffect(() => {
    if (!isOpen) return undefined;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  // Keep the active option in view when the list scrolls.
  useEffect(() => {
    if (isOpen) document.getElementById(optionId(listId, activeIndex))?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex, listId]);

  useEffect(() => () => window.clearTimeout(typeahead.current.timer), []);

  const searchFor = (char: string) => {
    const state = typeahead.current;
    window.clearTimeout(state.timer);
    state.query += char;
    state.timer = window.setTimeout(() => { state.query = ''; }, TYPEAHEAD_RESET_MS);
    return matchIndex(options, state.query, isOpen ? activeIndex : selectedIndex);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (isTypeaheadKey(event)) {
      const match = searchFor(event.key);
      if (match < 0) return;
      event.preventDefault();
      // Like a native select: closed, type-ahead changes the value; open, it moves the highlight.
      if (isOpen) setActiveIndex(match);
      else onChange(options[match]);
      return;
    }

    if (!isOpen) {
      if (opensList(event.key)) {
        event.preventDefault();
        open();
      }
      return;
    }

    const next = moveIndex(event.key, activeIndex, options.length);
    if (next !== null) {
      event.preventDefault();
      setActiveIndex(next);
    } else if (choosesOption(event.key)) {
      event.preventDefault();
      choose(activeIndex);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      choose(activeIndex);
    }
  };

  return (
    <div className="glass-select" ref={rootRef} data-open={isOpen}>
      <button
        id={id}
        type="button"
        className="field glass-select-trigger"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${id}`}
        aria-activedescendant={isOpen ? optionId(listId, activeIndex) : undefined}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleKeyDown}
      >
        <span className="glass-select-value">{value}</span>
        <span className="glass-select-chevron"><IconChevronDown /></span>
      </button>

      <ul id={listId} className="glass-select-list" role="listbox" aria-labelledby={labelId} tabIndex={-1}>
        {options.map((option, index) => (
          <li
            key={option}
            id={optionId(listId, index)}
            className="glass-select-option"
            role="option"
            aria-selected={index === selectedIndex}
            data-active={index === activeIndex}
            // Keep focus on the trigger so the keyboard and screen reader state stay in one place.
            onPointerDown={(event) => event.preventDefault()}
            onPointerMove={() => setActiveIndex(index)}
            onClick={() => choose(index)}
          >
            {option}
            {index === selectedIndex && <span className="glass-select-check"><IconCheck /></span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GlassSelect;
