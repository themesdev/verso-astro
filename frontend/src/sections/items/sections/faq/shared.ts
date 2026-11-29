import { cn } from '../../../recipes/cn';
import { container, section } from '../../../recipes/section';
import type { FaqVariant } from './types';

/** Classes of the FAQ, shared by Faq.astro and react/Faq.tsx. */
export const faqClasses = (variant: FaqVariant) => {
  const split = variant === 'split';
  return {
    root: section(),
    inner: container(split ? 'grid gap-12 lg:grid-cols-5 lg:gap-(--space-gap)' : 'flex flex-col gap-12'),
    head: cn('flex flex-col gap-6', split ? 'lg:sticky lg:top-24 lg:col-span-2 lg:self-start' : 'items-center text-center'),
    // stacked, split: details/summary with a hairline between questions.
    list: cn('divide-y border-y', split ? 'lg:col-span-3' : 'mx-auto w-full max-w-3xl'),
    details: 'group/faq',
    summary:
      's-press flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 on-hover:text-primary-soft-foreground text-start font-heading text-size-lg leading-(--text-line-height-heading) font-medium text-foreground [&::-webkit-details-marker]:hidden',
    chevron: 'shrink-0 text-muted-foreground transition-transform group-open/faq:rotate-180',
    answer: 'flex flex-col gap-3 pe-10 pb-6 text-muted-foreground',
    // grid: every answer open.
    grid: 'grid gap-x-(--space-gap) gap-y-10 md:grid-cols-2',
    item: 'flex flex-col gap-3',
    question: 'font-heading text-size-lg leading-(--text-line-height-heading) font-semibold text-foreground',
    gridAnswer: 'flex flex-col gap-3 text-muted-foreground',
    more: cn('text-muted-foreground', !split && 'text-center'),
    link: 'inline-flex min-h-11 items-center gap-2 rounded-sm font-medium text-primary-soft-foreground underline-offset-4 on-hover:underline on-press:text-foreground',
  };
};
