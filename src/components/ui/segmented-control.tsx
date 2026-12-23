import { useRef, type KeyboardEvent, type ReactElement } from 'react';
import { cn } from '@/lib/utils';

/**
 * A text label is the radio's accessible name. A non-text label (an icon)
 * must carry `ariaLabel`, so every radio has a name without overriding
 * visible text (WCAG 2.5.3 Label in Name).
 */
export type SegmentOption<T extends string | number> = {
  value: T;
  title?: string;
} & (
  | { label: string; ariaLabel?: never }
  | { label: ReactElement; ariaLabel: string }
);

type SegmentedControlProps<T extends string | number> = {
  options: readonly SegmentOption<T>[] | SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  size?: 'sm' | 'md';
  /** Names the radiogroup (WAI-ARIA APG radio group pattern). */
  ariaLabel: string;
};

/** Reads the nearest `dir` attribute, so keyboard stepping follows the page direction. */
function isRightToLeft(element: HTMLElement): boolean {
  return element.closest('[dir]')?.getAttribute('dir') === 'rtl';
}

export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  className,
  size = 'md',
  ariaLabel,
}: SegmentedControlProps<T>) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;
    // In right-to-left text the visual order flips, so ArrowLeft moves forward.
    const rtl = isRightToLeft(e.currentTarget);
    const forwardKey = rtl ? 'ArrowLeft' : 'ArrowRight';
    const backwardKey = rtl ? 'ArrowRight' : 'ArrowLeft';

    if (e.key === forwardKey || e.key === 'ArrowDown') {
      e.preventDefault();
      nextIndex = (index + 1) % options.length;
    } else if (e.key === backwardKey || e.key === 'ArrowUp') {
      e.preventDefault();
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIndex = options.length - 1;
    }

    const targetOption = options[nextIndex];
    if (nextIndex !== index && targetOption) {
      onChange(targetOption.value);
      buttonRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center rounded-lg border border-border bg-muted/60 p-1 text-muted-foreground',
        className,
      )}
    >
      {options.map((option, index) => {
        const isSelected = option.value === value;
        return (
          <button
            key={String(option.value)}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="radio"
            tabIndex={isSelected ? 0 : -1}
            aria-checked={isSelected}
            aria-label={option.ariaLabel}
            title={option.title ?? option.ariaLabel}
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              'rounded-md font-medium transition-all duration-150',
              size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm',
              isSelected
                ? 'bg-background text-foreground shadow-xs'
                : 'hover:text-foreground hover:bg-background/40',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
