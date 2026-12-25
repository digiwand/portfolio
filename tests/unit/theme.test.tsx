import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { act, render, renderHook, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DEFAULT_THEME, THEME_NAMES, themes } from 'styles/theme/colors';
import {
  LEGACY_THEME_STORAGE_KEY, THEME_STORAGE_KEY, generateThemeCss, tokenVar,
} from 'styles/theme/css-vars';
import { ThemeProvider, useTheme } from 'theme/ThemeProvider';

function ThemeName() {
  const { theme, setNextTheme } = useTheme();
  return <button type="button" onClick={setNextTheme}>{theme}</button>;
}

describe('theme tokens', () => {
  it('gives every theme the same tokens', () => {
    const keys = Object.keys(themes[DEFAULT_THEME]).sort();
    THEME_NAMES.forEach((name) => expect(Object.keys(themes[name]).sort()).toEqual(keys));
  });

  it('turns token names into kebab-case CSS variables', () => {
    expect(tokenVar('background')).toBe('var(--theme-background)');
    expect(tokenVar('headerBg')).toBe('var(--theme-header-bg)');
  });

  it('puts the default theme on :root and each theme on its data-theme selector', () => {
    const css = generateThemeCss();
    expect(css).toContain(`:root, [data-theme="${DEFAULT_THEME}"] {`);
    THEME_NAMES.forEach((name) => expect(css).toContain(`[data-theme="${name}"]`));
  });

  it('keeps public/theme-init.js on the same storage keys', () => {
    const script = readFileSync(join(process.cwd(), 'public/theme-init.js'), 'utf8');
    expect(script).toContain(`localStorage.getItem("${THEME_STORAGE_KEY}")`);
    expect(script).toContain(`localStorage.getItem("${LEGACY_THEME_STORAGE_KEY}")`);
  });
});

describe('ThemeProvider', () => {
  it('starts on the default theme', () => {
    render(<ThemeProvider><ThemeName /></ThemeProvider>);
    expect(screen.getByRole('button')).toHaveTextContent(DEFAULT_THEME);
  });

  it('restores a stored theme, including the legacy key', () => {
    window.localStorage.setItem(LEGACY_THEME_STORAGE_KEY, 'dark');
    render(<ThemeProvider><ThemeName /></ThemeProvider>);
    expect(screen.getByRole('button')).toHaveTextContent('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('ignores a stored value that is not a theme', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'neon');
    render(<ThemeProvider><ThemeName /></ThemeProvider>);
    expect(screen.getByRole('button')).toHaveTextContent(DEFAULT_THEME);
  });

  it('cycles through every theme, saves the choice and sets data-theme', () => {
    render(<ThemeProvider><ThemeName /></ThemeProvider>);
    const button = screen.getByRole('button');
    [...THEME_NAMES.slice(1), THEME_NAMES[0]].forEach((name) => {
      act(() => button.click());
      expect(button).toHaveTextContent(name);
      expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe(name);
      expect(document.documentElement.dataset.theme).toBe(name);
    });
  });

  it('throws when useTheme is used outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useTheme())).toThrow('useTheme must be used within ThemeProvider');
  });
});
