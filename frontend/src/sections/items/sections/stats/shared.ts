import { cn } from '../../../recipes/cn';
import { orphanFreeColumns, orphanFreePairs } from '../../../recipes/columns';
import { container, section } from '../../../recipes/section';
import type { StatsVariant } from './types';

// band: how much of its cell a figure may take, by the longest word among the row's values (12,000 and 99.9% are
// five, 4.2× four, 14 two; a comma, point or colon counts 0.4): about 0.6em a character at a display weight, so the
// row's figures share one size that fits the widest. Literal classes, so Tailwind sees them; --fit is read in cqi of
// each figure's own cell.
const FIT = ['[--fit:60cqi]', '[--fit:60cqi]', '[--fit:60cqi]', '[--fit:46cqi]', '[--fit:36cqi]', '[--fit:29cqi]', '[--fit:24cqi]'];
export const bandFit = (values: string[]) => {
  const width = (w: string) => [...w].reduce((n, ch) => n + (/[.,:'’·]/.test(ch) ? 0.4 : 1), 0);
  const longest = Math.max(1, ...values.flatMap((v) => v.trim().split(/\s+/)).map(width));
  return FIT[Math.ceil(longest)] ?? '[--fit:20cqi]';
};

/** Classes of the stats section, shared by Stats.astro and react/Stats.tsx. */
export const statsClasses = (variant: StatsVariant, count: number, values: string[] = []) => {
  const split = variant === 'split';
  const lead = variant === 'lead';
  const band = variant === 'band';
  return {
    root: section(),
    inner: container(split ? 'grid gap-12 lg:grid-cols-5 lg:gap-(--space-gap)' : band ? 'flex flex-col gap-10 lg:gap-12' : 'flex flex-col gap-16'),
    head: cn('flex flex-col gap-6', split && 'lg:col-span-2'),
    body: cn('flex flex-col gap-8', split && 'lg:col-span-3'),
    // A hairline above each figure; row from 1024px: one line of figures with hairlines between them instead.
    // band: three or four figures in one ruled row, a strong hairline at each figure's start. Four are 2 × 2 below
    // 1024px; three one under the other below 640px (three across a phone leaves each figure no room), then one row.
    // Each figure is a size container: the value is the step for the width (2xl, display, 1.3× display) but never
    // wider than its cell allows (bandFit), so a preset's larger display size or wider face shrinks the row's figures
    // together instead of running them into the next cell.
    list: band
      ? cn('grid gap-x-4 gap-y-8 sm:gap-x-(--space-gap)', count === 3 ? 'sm:grid-cols-3' : cn('grid-cols-2', orphanFreePairs(Math.min(Math.max(count, 2), 4))), bandFit(values))
      : lead
      ? // lead: one figure at 2.5× the display size over seven columns, the others down the end four under hairlines.
        'grid gap-10 ruled:border-t ruled:pt-8 lg:grid-cols-12 lg:gap-x-(--space-gap) lg:gap-y-0'
      : split
      ? 'grid gap-x-(--space-gap) gap-y-10 sm:grid-cols-2'
      : cn('grid gap-x-(--space-gap) gap-y-10 lg:gap-x-8', orphanFreeColumns(Math.min(Math.max(count, 2), 4))),
    item: band ? '@container flex min-w-0 flex-col gap-2 border-s border-border-strong ps-4 sm:ps-6' : lead ? 'flex flex-col gap-2 pt-6 ruled:border-t first:border-t-0 first:pt-0 lg:col-span-4 lg:col-start-9 lg:pb-8 lg:nth-2:border-t-0 lg:nth-2:pt-0 lg:first:col-span-7 lg:first:col-start-1 lg:first:row-span-6 lg:first:pb-0' : split ? 'flex flex-col gap-2 ruled:border-t ruled:pt-6' : 'flex flex-col gap-2 ruled:border-t ruled:pt-6 lg:ruled:border-t-0 lg:ruled:border-s lg:ruled:pt-0 lg:ruled:ps-8 lg:first:border-s-0 lg:first:ps-0',
    value: band
      ? 'order-first font-heading text-[min(var(--text-size-2xl),var(--fit))] leading-(--text-line-height-display) font-(--text-weight-display) tracking-(--text-letter-spacing-display) text-balance wrap-break-word text-foreground tabular-nums sm:text-[min(var(--text-size-display),var(--fit))] lg:text-[min(calc(var(--text-size-display)*1.3),var(--fit))]'
      : lead ? 'order-first font-heading text-size-2xl text-foreground tabular-nums' : 'order-first font-heading text-size-display text-foreground tabular-nums',
    // lead: the first figure, its label as a sentence under it.
    leadValue: 's-optical order-first font-heading text-[calc(var(--text-size-display)*1.6)] leading-(--text-line-height-display) font-(--text-weight-display) tracking-(--text-letter-spacing-display) text-foreground tabular-nums lg:text-[calc(var(--text-size-display)*2.5)]',
    leadLabel: 'max-w-xl font-heading text-size-xl leading-(--text-line-height-heading) font-semibold text-foreground',
    label: band ? 'font-mono text-size-sm uppercase tracking-wider text-muted-foreground' : 'font-medium text-foreground',
    detail: cn('text-muted-foreground', band && 'text-size-sm'),
    note: cn('text-size-sm text-muted-foreground', !split && !band && 'text-center', band && 'ruled:border-t ruled:pt-4'),
  };
};
