import { cn } from '../../../recipes/cn';
import { orphanFreeColumns } from '../../../recipes/columns';
import { container, section } from '../../../recipes/section';
import type { StepsVariant } from './types';


/** Classes of the steps section, shared by Steps.astro and react/Steps.tsx. */
export const stepsClasses = (variant: StepsVariant, count: number, image: boolean) => {
  const row = variant === 'row';
  const track = variant === 'track';
  return {
    root: section(),
    inner: container(row || track ? 'flex flex-col gap-16' : cn('grid gap-12 lg:gap-16', image && 'lg:grid-cols-2 lg:items-center')),
    text: cn('flex flex-col', track ? 'gap-12' : 'gap-10', !row && !track && !image && 'mx-auto w-full max-w-2xl'),
    // row: numbers on a line that joins them from 1024px; vertical: numbers down a line.
    // row: as many columns as steps, never one alone on a row (recipes/columns).
    list: row ? cn('grid gap-x-8 gap-y-12', orphanFreeColumns(count)) : 'flex flex-col',
    item: row ? 'flex flex-col gap-5' : 'group/step flex gap-5',
    marker: row ? 'flex items-center gap-4' : 'flex flex-col items-center',
    number:
      'flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background font-heading font-semibold text-primary-soft-foreground tabular-nums',
    line: row ? 'hidden h-0.5 flex-1 bg-border lg:block' : 'my-2 w-0.5 flex-1 bg-border',
    body: cn('flex flex-col gap-2', !row && 'pt-1.5 pb-10 group-last/step:pb-0'),
    title: 'font-heading text-size-lg leading-(--text-line-height-heading) font-semibold text-foreground',
    text2: 'text-muted-foreground',
    // track: phases on one time axis. A row per step, under a hairline: its span, title and text in four columns, its bar
    // in a lane of eight (one column per unit, drawn as faint rules from the border token). Below 768px stacked.
    trackList: 'flex flex-col border-b',
    trackRow: 'grid gap-4 border-t py-6 md:grid-cols-12 md:items-center md:gap-(--space-gap)',
    trackText: 'flex flex-col gap-1 md:col-span-5 lg:col-span-4',
    span: 'font-mono text-size-sm text-muted-foreground tabular-nums',
    lane: 'grid h-10 items-center bg-size-(--track-unit) bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px)] md:col-span-7 lg:col-span-8',
    bar: 'h-6 rounded-sm bg-primary',
    axis: 'hidden md:grid md:grid-cols-12 md:gap-(--space-gap)',
    ticks: 'grid font-mono text-size-sm text-muted-foreground tabular-nums md:col-span-7 md:col-start-6 lg:col-span-8 lg:col-start-5',
    tick: 'ps-1.5',
    figure: 'overflow-hidden rounded-card border bg-card',
    image: 'block h-auto w-full',
  };
};

/** track: where each step's bar sits on the axis (units from 1). A step without a start follows the one before it; a
 *  step without a length lasts one unit. Clamped to the axis. */
export const trackSpans = (steps: { start?: number | null; length?: number | null }[], units: number) => {
  let next = 1;
  return steps.map((s) => {
    const start = Math.min(Math.max(1, s.start ?? next), units);
    const length = Math.min(Math.max(1, s.length ?? 1), units - start + 1);
    next = start + length;
    return { start, end: start + length - 1, length };
  });
};

/** The inline style of a lane (its columns and the rule every unit) and of a bar (its columns). Numbers only. */
export const laneStyle = (units: number) => ({ gridTemplateColumns: `repeat(${units}, minmax(0, 1fr))`, '--track-unit': `calc(100% / ${units}) 100%` });
export const barStyle = (span: { start: number; length: number }) => ({ gridColumn: `${span.start} / span ${span.length}` });
