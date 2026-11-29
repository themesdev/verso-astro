/** A style object (vendored: the React type, without React). */
type CSSProperties = Record<string, string | number>;
import { cn } from '../../../recipes/cn';
import { container } from '../../../recipes/section';
import type { ImageRef } from '../../../parts/kinds';
import type { LogosVariant } from './types';

/** Classes of the logo strip, shared by Logos.astro and react/Logos.tsx. */
export const logosClasses = (variant: LogosVariant) => ({
  // Half the section rhythm: a strip, not a chapter.
  root: 'py-[calc(var(--space-section)/2)]',
  inner: container('flex flex-col gap-8'),
  caption: 'text-center text-size-sm font-medium text-muted-foreground',
  // row and grid: one centred wrap with the same gap both ways (--logo-gap); each logo takes an equal share of its row
  // (--cols per width, logoColumns), so rows are full and a short last row (a prime count) sits centred, never
  // one logo alone. Every logo is centred on its cell's vertical axis.
  list: (count: number) =>
    variant === 'marquee'
      ? 'flex shrink-0 items-center gap-x-16 pe-16 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-8 motion-reduce:pe-0'
      : cn('flex flex-wrap justify-center gap-(--logo-gap)', variant === 'grid' ? '[--logo-gap:calc(var(--space-gap)/2)]' : '[--logo-gap:var(--space-gap)]', logoColumns(count)),
  item: (_count: number) =>
    cn(
      // Marks in the full text colour: a strip of small grey logos reads as filler (the factory's small-grey-logo-strip).
      'flex min-w-0 max-w-full items-center justify-center text-foreground',
      variant !== 'marquee' && 'h-16 basis-[calc((100%-(var(--cols)-1)*var(--logo-gap))/var(--cols))]',
      variant === 'grid' && 'h-24 rounded-card border bg-background px-6',
    ),
  // The cell, its link and the mark let go of their content width (min-width 0, at most 100%), so a wide mark in a
  // narrow cell (a theme that sets the still marquee or the row as a grid of fixed tracks) scales down whole (the mask
  // is contain) instead of running into its neighbour or past the screen (logo-wall-overflow). The mark's own cap,
  // min(10rem, 100%), is in sections.css › .s-logo-mask.
  link: 's-press flex min-h-11 min-w-0 max-w-full items-center rounded-sm on-hover:text-primary-soft-foreground',
  mark: 's-logo-mask',
  // marquee: the caption row holds the pause button at its end; the rail moves (sections.css › .s-marquee).
  head: 'relative flex min-h-11 items-center justify-center px-12',
  pause:
    's-press group absolute end-0 top-0 inline-flex size-11 items-center justify-center rounded-button text-muted-foreground on-hover:text-foreground motion-reduce:hidden',
  // With reduced motion nothing moves: the copy and the button go.
  clone: 'motion-reduce:hidden',
  pauseIcon: 'group-aria-pressed:hidden',
  playIcon: 'hidden group-aria-pressed:block',
});

// Literal classes, so Tailwind sees them: the logos per row on phones (up to 3), from 640px (up to 4) and from 1024px
// (up to 8).
const COLS = { 1: '[--cols:1]', 2: '[--cols:2]', 3: '[--cols:3]', 4: '[--cols:4]' } as const;
const SM_COLS = { 1: 'sm:[--cols:1]', 2: 'sm:[--cols:2]', 3: 'sm:[--cols:3]', 4: 'sm:[--cols:4]' } as const;
const LG_COLS = { 1: 'lg:[--cols:1]', 2: 'lg:[--cols:2]', 3: 'lg:[--cols:3]', 4: 'lg:[--cols:4]', 5: 'lg:[--cols:5]', 6: 'lg:[--cols:6]', 7: 'lg:[--cols:7]', 8: 'lg:[--cols:8]' } as const;

/** The columns for n logos with at most max per row: all in one row when they fit; else the widest count (down to
 *  half of max) whose last row is fullest, a divisor first (8 at 4: 4 × 2; 5 at 4: 3 + 2; 7 at 4: 4 + 3; 10 at 8: 5 × 2). */
export const bestColumns = (n: number, max: number) => {
  if (n <= max) return Math.max(1, n);
  let best = max;
  let score = -1;
  for (let c = max; c >= Math.max(2, Math.ceil(max / 2)); c--) {
    const rest = n % c;
    const fill = rest === 0 ? 1 : rest / c;
    if (fill > score + 1e-9) [best, score] = [c, fill];
  }
  return best;
};

/** The --cols classes for n logos per width. */
export const logoColumns = (n: number) =>
  cn(COLS[bestColumns(n, 3) as keyof typeof COLS], SM_COLS[bestColumns(n, 4) as keyof typeof SM_COLS], LG_COLS[bestColumns(n, 8) as keyof typeof LG_COLS]);

/** marquee: the pause button's name; aria-pressed is true while paused. */
export const MARQUEE_PAUSE_LABEL = 'Pause the logos';

/** marquee: one lap takes 5 seconds per logo, so a longer list does not run faster. */
export const marqueeStyle = (count: number): CSSProperties & Record<'--marquee-duration', string> => ({ '--marquee-duration': `${Math.max(20, count * 5)}s` });
export const marqueeStyleAttr = (count: number) => `--marquee-duration: ${Math.max(20, count * 5)}s`;

/**
 * The mark's height: optically even marks have about the same area, not the same height, so a long wordmark is not
 * tiny next to a compact one. A 3.5:1 mark is 38px tall; others between 27 and 51px.
 */
export const markHeight = (image: ImageRef, scale?: number | null) => {
  const ratio = image.width && image.height ? image.width / image.height : 3.5;
  // Equal area: height ∝ 1/√ratio, held between 0.72× and 1.35× of the 3.5:1 mark's 38px (about 1.35× the earlier 28px); then the editor's scale
  // for a mark whose drawing fills its box more or less than most (60-160%).
  const auto = Math.min(1.35, Math.max(0.72, Math.sqrt(3.5 / ratio)));
  const own = Math.min(160, Math.max(60, scale ?? 100)) / 100;
  return `${Math.round(38 * auto * own)}px`;
};

/** The logo file as a mask (sections.css › .s-logo-mask), at its own aspect ratio. Same object for both components. */
export const maskStyle = (image: ImageRef, scale?: number | null): CSSProperties & Record<'--logo', string> => ({
  '--logo': `url(${JSON.stringify(image.src)})`,
  aspectRatio: `${image.width} / ${image.height}`,
  height: markHeight(image, scale),
});
/** The same as a style attribute string (Astro). */
export const maskStyleAttr = (image: ImageRef, scale?: number | null) =>
  `--logo: url(${JSON.stringify(image.src)}); aspect-ratio: ${image.width} / ${image.height}; height: ${markHeight(image, scale)}`;
