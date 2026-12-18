import { DEFAULT_THEME_ID, KIT_THEMES, findTheme, themeVariables } from './themes';

describe('kit themes', () => {
  it('has unique ids and Walnut & Brass first', () => {
    const ids = KIT_THEMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(DEFAULT_THEME_ID).toBe('walnut');
  });

  it('falls back to the default theme for an unknown id', () => {
    expect(findTheme('blue').id).toBe('blue');
    expect(findTheme('nope').id).toBe('walnut');
  });

  it('maps the page colours to the --t-* variables', () => {
    const vars = themeVariables(findTheme('garnet'));
    expect(vars['--t-acc']).toBe('#a11f35');
    expect(vars['--t-on-acc']).toBe('#ffffff');
    expect(Object.keys(vars)).toHaveLength(16);
    expect(Object.keys(vars).every((k) => k.startsWith('--t-'))).toBe(true);
  });
});
