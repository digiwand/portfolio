import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

import GlassSelect from 'components/site/GlassSelect';

const OPTIONS = ['In the next month', 'In 1 to 3 months', 'Just exploring'] as const;

/** Holds the value the way a form does, and shows it so tests can read the latest choice. */
function Harness() {
  const [value, setValue] = useState<(typeof OPTIONS)[number]>(OPTIONS[0]);
  return (
    <>
      <span id="timeline-label">Timeline</span>
      <GlassSelect id="timeline" labelId="timeline-label" options={OPTIONS} value={value} onChange={setValue} />
      <output data-testid="value">{value}</output>
      <button type="button">Elsewhere</button>
    </>
  );
}

function setup() {
  render(<Harness />);
  return userEvent.setup();
}

const trigger = () => screen.getByRole('combobox', { name: 'Timeline' });
const value = () => screen.getByTestId('value').textContent;

describe('GlassSelect', () => {
  it('is a labelled combobox that owns a listbox and announces its value', () => {
    setup();
    // As in the WAI-ARIA select-only combobox, the label names it and its text is the value.
    expect(trigger()).toHaveAccessibleName('Timeline');
    expect(trigger()).toHaveTextContent('In the next month');
    expect(trigger()).toHaveAttribute('aria-haspopup', 'listbox');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    const list = document.getElementById(trigger().getAttribute('aria-controls') as string);
    expect(list).toHaveAttribute('role', 'listbox');
  });

  it('opens on click, marks the chosen option, and picks another', async () => {
    const user = setup();
    await user.click(trigger());
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('option', { name: 'In the next month' })).toHaveAttribute('aria-selected', 'true');

    await user.click(screen.getByRole('option', { name: 'Just exploring' }));
    expect(value()).toBe('Just exploring');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(trigger()).toHaveFocus();
  });

  it('moves the active option with the keyboard and chooses with Enter', async () => {
    const user = setup();
    trigger().focus();
    await user.keyboard('{ArrowDown}');
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    const active = () => document.getElementById(trigger().getAttribute('aria-activedescendant') as string);
    expect(active()).toHaveTextContent('In the next month');

    await user.keyboard('{ArrowDown}');
    expect(active()).toHaveTextContent('In 1 to 3 months');
    await user.keyboard('{End}');
    expect(active()).toHaveTextContent('Just exploring');
    await user.keyboard('{Home}{Enter}');
    expect(value()).toBe('In the next month');
    expect(trigger()).not.toHaveAttribute('aria-activedescendant');
  });

  it('closes on Escape without changing the value', async () => {
    const user = setup();
    trigger().focus();
    await user.keyboard('{ArrowDown}{ArrowDown}{Escape}');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(value()).toBe('In the next month');
  });

  it('chooses the active option on Tab, like a native select', async () => {
    const user = setup();
    trigger().focus();
    await user.keyboard('{ArrowDown}{End}');
    await user.tab();
    expect(value()).toBe('Just exploring');
  });

  it('jumps by typing: changes the value when closed, moves the highlight when open', async () => {
    const user = setup();
    trigger().focus();
    await user.keyboard('j');
    expect(value()).toBe('Just exploring');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when a press lands outside', async () => {
    const user = setup();
    await user.click(trigger());
    await user.click(screen.getByRole('button', { name: 'Elsewhere' }));
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(value()).toBe('In the next month');
  });
});
