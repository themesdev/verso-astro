import { cn } from '../../../recipes/cn';
import { container, section } from '../../../recipes/section';
import type { FeaturesVariant } from './types';

// Literal classes, so Tailwind sees them.
const COLUMNS = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' } as const;

/** Classes of the features section, shared by Features.astro and react/Features.tsx. */
export const featuresClasses = (variant: FeaturesVariant, columns: 2 | 3 | 4, count = 6) => {
  const split = variant === 'split';
  const board = variant === 'board';
  const bento = variant === 'bento';
  return {
    root: section(),
    inner: container(split ? 'grid gap-12 lg:grid-cols-5 lg:gap-(--space-gap)' : 'flex flex-col gap-16'),
    head: cn(split && 'lg:sticky lg:top-24 lg:col-span-2 lg:self-start'),
    list: split
      ? 'flex flex-col gap-8 lg:col-span-3 ruled:gap-0 ruled:divide-y'
      : board
        ? // board: a ruled sheet, no gaps; the outer rule on top and start, each cell draws its end and bottom rule.
          cn('grid border-t border-s sm:grid-cols-2', COLUMNS[columns])
        : bento
          ? 'grid gap-(--space-gap) sm:grid-cols-2 lg:grid-cols-3'
          : cn('grid gap-(--space-gap) sm:grid-cols-2', COLUMNS[columns]),
    item: cn(
      'flex gap-4',
      split ? 'py-6 first:pt-0 last:pb-0' : 'flex-col',
      variant === 'cards' && 's-glow rounded-card border bg-card p-6',
      board && 'gap-6 border-e border-b p-6 lg:p-8',
      // bento: the rest sit open under a hairline, so only the lead is a box.
      bento && 'ruled:border-t ruled:pt-6',
      // bento: in two columns (640-1023px) an odd number after the lead would leave the last one alone: it spans both.
      bento && count % 2 === 0 && 'sm:last:col-span-2 lg:last:col-span-1',
    ),
    // board with numbered: the cell's place, only for features that come in a real order.
    index: 'font-mono text-size-sm text-muted-foreground tabular-nums',
    icon: cn(
      'flex size-10 shrink-0 items-center justify-center text-primary-soft-foreground',
      board ? 'rounded-sm border border-border-strong' : 'rounded-md bg-primary-soft',
    ),
    // bento: the lead feature, two columns by two rows from 1024px, with its picture running to the tile's edge.
    lead: 's-glow flex flex-col gap-6 overflow-hidden rounded-card border bg-card sm:col-span-2 lg:row-span-2',
    leadBody: 'flex flex-col gap-3 p-6 lg:p-10 lg:pb-0',
    leadTitle: 'font-heading text-size-xl leading-(--text-line-height-heading) font-semibold tracking-(--text-letter-spacing-heading) text-foreground lg:text-size-2xl',
    leadText: 'max-w-md text-size-lg text-muted-foreground',
    leadFigure: 'mt-auto ps-6 lg:ps-10',
    leadImage: 'block h-auto w-full rounded-ss-card border-s border-t',
    body: 'flex flex-col gap-2',
    title: 'font-heading text-size-lg leading-(--text-line-height-heading) font-semibold text-foreground',
    text: 'text-muted-foreground',
    link: 'mt-1 self-start rounded-sm font-medium text-primary-soft-foreground underline-offset-4 on-hover:underline on-press:text-foreground',
  };
};
