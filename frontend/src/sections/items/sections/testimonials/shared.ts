import { cn } from '../../../recipes/cn';
import { container, section } from '../../../recipes/section';
import type { TestimonialsVariant } from './types';

/** Classes of the testimonials, shared by Testimonials.astro and react/Testimonials.tsx. */
export const testimonialsClasses = (variant: TestimonialsVariant) => {
  const single = variant === 'single';
  const lead = variant === 'lead';
  return {
    root: section(),
    inner: container('flex flex-col gap-16'),
    // single: one figure, centred and large.
    single: 'mx-auto flex max-w-3xl flex-col items-center gap-10 text-center',
    bigQuote: 'font-heading text-size-xl leading-(--text-line-height-heading) font-medium tracking-(--text-letter-spacing-heading) text-foreground sm:text-size-2xl',
    // grid: cards.
    grid: 'grid gap-(--space-gap) md:grid-cols-2 lg:grid-cols-3',
    card: 's-glow flex h-full flex-col justify-between gap-8 rounded-card border bg-card p-6 lg:p-8',
    quote: 'text-size-lg leading-(--text-line-height-body) text-foreground',
    caption: cn('flex items-center gap-4', single ? 'justify-center text-start' : !lead && 'ruled:border-t ruled:pt-6'),
    // lead: one quote at the section heading's size with its mark hanging outside the text edge, the person on its
    // baseline at the end; then a pair under hairlines.
    leadFigure: 'grid gap-8 ruled:border-t ruled:pt-10 lg:grid-cols-12 lg:items-end lg:gap-(--space-gap) lg:ruled:pt-14',
    leadQuote: 'relative font-heading text-size-2xl text-foreground lg:col-span-8',
    hang: 'absolute end-full select-none',
    leadCaption: 'flex items-center gap-4 lg:col-span-3 lg:col-start-10',
    pair: 'grid gap-10 md:grid-cols-2 md:gap-(--space-gap)',
    pairFigure: 'flex h-full flex-col justify-between gap-8 ruled:border-t ruled:pt-6',
    pairQuote: 'relative text-size-lg leading-(--text-line-height-body) text-foreground',
    // The person's visual (parts/avatar): photo or monogram, larger beside the single quote.
    size: (single ? 'lg' : 'md') as 'lg' | 'md',
    who: 'flex flex-col',
    name: 'font-semibold text-foreground',
    role: 'text-muted-foreground',
  };
};

/** The quote with its marks (the editor writes the words only). */
export const quoted = (text: string) => `“${text.trim()}”`;


/** The closing words with their mark; the opening mark hangs in its own span (lead). */
export const closed = (text: string) => `${text.trim()}”`;
