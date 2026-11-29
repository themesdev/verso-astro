import { action } from '../../../recipes/action';
import { cn } from '../../../recipes/cn';
import { container, section } from '../../../recipes/section';
import type { PricingPlan, PricingVariant } from './types';

// Literal classes, so Tailwind sees them: the card grid takes the plan count as its columns from 1024px.
// One column until the plans fit side by side: 2 from 768px, 3 only from 1024px (never 2 + 1), 4 as 2 × 2 then a row.
const COLUMNS = { 1: 'lg:max-w-md lg:mx-auto', 2: 'md:grid-cols-2 lg:max-w-4xl lg:mx-auto', 3: 'lg:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' } as const;

/** Classes of the pricing section, shared by Pricing.astro and react/Pricing.tsx. The monthly/yearly switch is a
 *  checkbox: while it is checked (group-has-checked/pricing) the yearly prices show and the monthly ones hide. */
export const pricingClasses = (variant: PricingVariant, count: number) => {
  const list = variant === 'list';
  return {
    root: section('group/pricing'),
    inner: container('flex flex-col gap-12'),
    top: cn('flex flex-col gap-8', !list && 'items-center'),
    // The switch: Monthly [track] Yearly, and the saving beside it.
    billing: cn('flex flex-wrap items-center gap-x-4 gap-y-2', !list && 'justify-center'),
    switchLabel: 'inline-flex min-h-11 cursor-pointer items-center gap-3 font-medium',
    monthlyWord: 'text-foreground group-has-checked/pricing:text-muted-foreground',
    yearlyWord: 'text-muted-foreground group-has-checked/pricing:text-foreground',
    track: 'relative inline-flex h-6 w-11 shrink-0',
    switch: 's-press peer absolute inset-0 cursor-pointer appearance-none rounded-full bg-muted-foreground on-hover:bg-foreground checked:bg-primary forced-colors:border',
    knob: 'pointer-events-none absolute start-0.5 top-0.5 size-5 rounded-full bg-background transition-transform peer-checked:translate-x-5 rtl:peer-checked:-translate-x-5',
    // The note and the badge are statuses, not actions: on foreground, so an accent preset leaves them alone (accent-overuse).
    saving: 'rounded-full border border-border-strong px-3 py-1 text-size-sm font-medium text-foreground',
    // What the switch shows and hides.
    monthlyOnly: 'group-has-checked/pricing:hidden',
    yearlyOnly: 'hidden group-has-checked/pricing:inline',
    billed: 'text-size-sm text-muted-foreground',

    // cards: a subgrid per card, so names, prices, buttons and lists line up across the row.
    cards: cn('grid gap-(--space-gap)', COLUMNS[Math.min(Math.max(count, 1), 4) as 1 | 2 | 3 | 4]),
    card: (plan: PricingPlan) =>
      cn('s-glow row-span-4 grid grid-rows-subgrid gap-6 rounded-card border bg-card p-6 text-start', plan.featured && 'border-primary ring-1 ring-primary'),
    planHead: 'flex flex-col gap-2',
    nameRow: 'flex flex-wrap items-center gap-x-3 gap-y-1',
    name: 'font-heading text-size-lg leading-(--text-line-height-heading) font-semibold text-foreground',
    badge: 'rounded-full bg-foreground px-2.5 py-0.5 text-size-sm font-medium text-background',
    description: 'text-muted-foreground',
    colDescription: 'font-normal text-muted-foreground max-md:hidden',
    priceBox: 'flex flex-col gap-1',
    price: cn('flex', variant === 'table' ? 'flex-col' : 'flex-wrap items-baseline gap-x-2'),
    amount: 'font-heading text-size-2xl text-foreground',
    period: 'text-muted-foreground',
    cardAction: (plan: PricingPlan) => cn(action({ emphasis: plan.action.emphasis ?? (plan.featured ? 'primary' : 'secondary') }), 'w-full self-start'),
    features: 'flex flex-col gap-3 ruled:border-t ruled:pt-6',
    feature: 'flex gap-3',
    check: 'mt-1 shrink-0 text-primary-soft-foreground',

    // list: one row per plan.
    rows: 'flex flex-col divide-y rounded-card border bg-card',
    row: 'grid gap-6 p-6 md:grid-cols-12 md:items-center md:gap-8 lg:p-8',
    rowText: 'flex flex-col gap-3 md:col-span-6',
    rowFeatures: 'flex flex-wrap gap-x-6 gap-y-2 pt-1',
    rowPrice: 'flex flex-col gap-1 md:col-span-3',
    rowAction: (plan: PricingPlan) =>
      cn(action({ emphasis: plan.action.emphasis ?? (plan.featured ? 'primary' : 'secondary') }), 'max-md:w-full md:col-span-3 md:justify-self-end'),

    // table: plans as columns in a scroll region of their own.
    // relative: the screen-reader-only text inside is positioned against the region, so it scrolls (and clips) with it.
    // s-scroll-cue: a shadow at the edge that has more columns past it, so a cut column reads as scrollable.
    region: 's-scroll-cue relative overflow-x-auto rounded-card border bg-card',
    table: 'w-full min-w-144 border-collapse text-start',
    corner: 'sticky start-0 z-10 w-32 bg-card md:w-1/4',
    colHead: (plan: PricingPlan) => cn('p-4 pt-6 text-start align-bottom lg:px-6', plan.featured && 'bg-primary-soft/50'),
    rowHead: 'sticky start-0 z-10 bg-card p-4 text-start font-normal text-foreground lg:px-6',
    cell: (plan: PricingPlan) => cn('p-4 align-top text-muted-foreground lg:px-6', plan.featured && 'bg-primary-soft/50'),
    priceCell: (plan: PricingPlan) => cn('px-4 pt-2 align-top lg:px-6', plan.featured && 'bg-primary-soft/50'),
    actionCell: (plan: PricingPlan) => cn('px-4 pt-4 pb-6 align-top lg:px-6', plan.featured && 'bg-primary-soft/50'),
    tableAction: (plan: PricingPlan) => action({ emphasis: plan.action.emphasis ?? (plan.featured ? 'primary' : 'secondary') }),
    tr: 'border-t',
    // A group: its own <tbody>, opened by a title row (th scope=rowgroup) with an empty cell per plan, so the
    // featured column's tint runs on through it.
    groupRow: 'border-t border-border-strong',
    groupHead: 'sticky start-0 z-10 bg-card px-4 pt-8 pb-3 text-start align-bottom font-heading text-size-base font-semibold text-foreground lg:px-6',
    groupCell: (plan: PricingPlan) => cn('px-4 pt-8 pb-3 lg:px-6', plan.featured && 'bg-primary-soft/50'),
    yes: 'text-primary-soft-foreground',
    no: 'text-muted-foreground',

    note: cn('text-size-sm text-muted-foreground', !list && 'text-center'),
  };
};

/** A comparison value: yes and no draw an icon, anything else is text. */
export const cellKind = (value: string) => {
  const v = value.trim().toLowerCase();
  return v === 'yes' ? 'yes' : v === 'no' ? 'no' : 'text';
};

/** The switch shows when any plan has a yearly price. */
export const hasYearly = (plans: PricingPlan[]) => plans.some((p) => !!p.yearlyPrice);
