/**
 * Shared layout and UI primitives must render correctly in right-to-left
 * pages, so they use logical utilities (`ms-*`, `pe-*`, `start-*`,
 * `border-e`, `text-start`) instead of physical left/right ones.
 */
const sources = import.meta.glob<string>(
  ['/src/components/**/*.tsx', '!/src/components/**/__tests__/**'],
  { query: '?raw', import: 'default', eager: true },
);

const PHYSICAL_UTILITY =
  /(?<![\w-])(?:[\w[\]&>=~+()-]+:)*-?(?:left|right|ml|mr|pl|pr|scroll-ml|scroll-mr|text-left|text-right|border-l|border-r|rounded-l|rounded-r|rounded-tl|rounded-tr|rounded-bl|rounded-br|float-left|float-right)(?:-[\w./[\]%-]+)?(?![\w-])/g;

/** Utility-like tokens inside string literals only, so prop names and code stay out. */
function physicalUtilities(source: string): string[] {
  const found: string[] = [];
  for (const [literal] of source.matchAll(/(['"`])(?:(?!\1)[^\\\n]|\\.)*\1/g)) {
    if (!/[\s:-]/.test(literal)) continue;
    for (const [token] of literal.slice(1, -1).matchAll(PHYSICAL_UTILITY)) {
      if (token.length > 0 && token.includes('-')) found.push(token);
    }
  }
  return found;
}

describe('logical direction in shared components', () => {
  it('scans the shared component sources', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(10);
  });

  it.each(Object.entries(sources))(
    '%s uses no physical left/right utilities',
    (_path, source) => {
      expect(physicalUtilities(source)).toEqual([]);
    },
  );

  it('flags physical utilities, so the check can fail', () => {
    expect(
      physicalUtilities(
        `className="border-r pl-4 focus:left-4 [&>svg]:right-2"`,
      ),
    ).toEqual(['border-r', 'pl-4', 'focus:left-4', '[&>svg]:right-2']);
  });

  it('allows logical utilities and plain words', () => {
    expect(
      physicalUtilities(
        `className="border-e ps-4 focus:start-4 text-start" side="left"`,
      ),
    ).toEqual([]);
  });
});
