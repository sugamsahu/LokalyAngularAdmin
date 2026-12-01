import { readableBrandColour } from './brand-colour';

const lum = (hex: string) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.substr(i, 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

describe('readableBrandColour', () => {
  it('darkens the Lokaly blue until white text is readable (4.5 : 1)', () => {
    const out = readableBrandColour('#24C9FC', '#ffffff');
    expect(out).toBe('#1580a0');
    expect(contrast(out, '#ffffff')).toBeGreaterThanOrEqual(4.5);
  });

  it('works for any configured colour, including short #rgb', () => {
    for (const c of ['#AEDEFF', '#ff9900', '#0f0', '#5ce1e6']) {
      expect(contrast(readableBrandColour(c, '#fff'), '#ffffff')).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('leaves colours that already pass, dark text colours and non-hex values alone', () => {
    expect(readableBrandColour('#1d4ed8', '#ffffff')).toBe('#1d4ed8');
    expect(readableBrandColour('#24C9FC', '#0b2a3a')).toBe('#24C9FC');
    expect(readableBrandColour('rgb(36, 201, 252)', '#ffffff')).toBe('rgb(36, 201, 252)');
  });
});
