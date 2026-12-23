import themeCss from '@/index.css?raw';

/**
 * Guards the claim in src/index.css: every text token keeps WCAG AA 4.5:1 on
 * the surfaces it sits on, in both themes. Values are read from the shipped
 * stylesheet, so a palette edit that breaks contrast fails here.
 */

type Oklch = readonly [number, number, number];
type Rgb = readonly [number, number, number];

function readBlock(css: string, selector: string): Map<string, Oklch> {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`missing ${selector} block`);
  const end = css.indexOf('}', start);
  const tokens = new Map<string, Oklch>();
  const pattern = /--([\w-]+):\s*oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/g;
  for (const [, name, l, c, h] of css.slice(start, end).matchAll(pattern)) {
    if (name === undefined) continue;
    tokens.set(name, [Number(l), Number(c), Number(h)]);
  }
  return tokens;
}

function toLinearSrgb([l, c, h]: Oklch): Rgb {
  const hue = (h * Math.PI) / 180;
  const a = c * Math.cos(hue);
  const b = c * Math.sin(hue);
  const lc = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const mc = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const sc = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (v: number): number => Math.min(1, Math.max(0, v));
  return [
    clamp(4.0767416621 * lc - 3.3077115913 * mc + 0.2309699292 * sc),
    clamp(-1.2684380046 * lc + 2.6097574011 * mc - 0.3413193965 * sc),
    clamp(-0.0041960863 * lc - 0.7034186147 * mc + 1.707614701 * sc),
  ];
}

const encode = (v: number): number =>
  v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
const decode = (v: number): number =>
  v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;

/** Composites `fg` at `alpha` over `bg` in sRGB, as the browser does. */
function overlay(fg: Rgb, bg: Rgb, alpha: number): Rgb {
  const mix = (i: 0 | 1 | 2): number =>
    decode(encode(fg[i]) * alpha + encode(bg[i]) * (1 - alpha));
  return [mix(0), mix(1), mix(2)];
}

function luminance([r, g, b]: Rgb): number {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: Rgb, b: Rgb): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const TEXT_ON_SURFACE: ReadonlyArray<readonly [string, string]> = [
  ['foreground', 'background'],
  ['card-foreground', 'card'],
  ['popover-foreground', 'popover'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'card'],
  ['muted-foreground', 'muted'],
  ['primary-foreground', 'primary'],
  ['secondary-foreground', 'secondary'],
  ['accent-foreground', 'accent'],
  ['destructive-foreground', 'destructive'],
  ['positive', 'background'],
  ['positive', 'card'],
  ['positive', 'muted'],
  ['negative', 'background'],
  ['negative', 'card'],
  ['negative', 'muted'],
  ['tint-1-foreground', 'tint-1'],
  ['tint-2-foreground', 'tint-2'],
  ['tint-3-foreground', 'tint-3'],
  ['tint-4-foreground', 'tint-4'],
  ['tint-5-foreground', 'tint-5'],
];

const STATUS_ON_OWN_TINT = ['positive', 'negative'] as const;

describe.each([
  ['light', ':root'],
  ['dark', '.dark'],
] as const)('%s theme contrast', (_theme, selector) => {
  const tokens = readBlock(themeCss, selector);
  const color = (name: string): Rgb => {
    const value = tokens.get(name);
    if (value === undefined) throw new Error(`missing --${name}`);
    return toLinearSrgb(value);
  };

  it.each(TEXT_ON_SURFACE)('%s on %s meets 4.5:1', (fg, bg) => {
    expect(contrast(color(fg), color(bg))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(STATUS_ON_OWN_TINT)('%s on its own 10%% tint meets 4.5:1', (fg) => {
    const tint = overlay(color(fg), color('background'), 0.1);
    expect(contrast(color(fg), tint)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('theme contrast checker', () => {
  it('rejects a pair that fails AA, so the gate can fail', () => {
    const grey = toLinearSrgb([0.7, 0, 0]);
    const white = toLinearSrgb([1, 0, 0]);
    expect(contrast(grey, white)).toBeLessThan(4.5);
  });
});
