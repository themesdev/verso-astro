// The pricing section's plans as schema.org offers (seo-jsonld-kind), for a <script type="application/ld+json"> on the
// pricing page. Framework-free, both editions:
//   Astro:   <JsonLd data={pricingJsonLd(pricing, { name: 'Your product', site: Astro.site! })} />   (parts/seo/JsonLd.astro)
//   Next.js: <JsonLd data={pricingJsonLd(pricing, { name: 'Your product', site: siteUrl })} />       (parts/seo/react/JsonLd.tsx)
// One Offer per price the cards write: the monthly price, and the yearly one when the plan has it. "Free" is 0; a plan
// without a number (Custom, Talk to us) has no offer. The prices are parsed from the shown strings, so they equal what
// the page shows, which the kit's seo step checks (jsonld-content).
import { absoluteUrl, compact, organizationRef, type SiteUrl } from '../../../parts/seo/json-ld';
import type { PricingContent } from './types';

const SYMBOLS: Record<string, string> = { $: 'USD', '€': 'EUR', '£': 'GBP', '¥': 'JPY', '₹': 'INR', '₩': 'KRW', '₽': 'RUB', '₺': 'TRY', 'R$': 'BRL', 'A$': 'AUD', 'C$': 'CAD', 'CHF': 'CHF', kr: 'SEK', 'zł': 'PLN' };

/** A shown price as an amount and its currency: "€1.200" → 1200 EUR, "$12.50" → 12.5 USD, "Free" → 0, "Custom" → null. */
export function parsePrice(shown: string | null | undefined): { amount: number; currency?: string } | null {
  const s = (shown ?? '').trim();
  if (!s) return null;
  if (/^(free|gratis|kostenlos|gratuit|0)$/i.test(s)) return { amount: 0 };
  const m = s.match(/\d[\d.,\s ]*/);
  if (!m) return null;
  const digits = m[0].replace(/[\s ]+$/, '').replace(/[\s ]/g, '');
  // The last separator is the decimal one when 1 or 2 digits follow it; every other separator groups thousands.
  const last = Math.max(digits.lastIndexOf('.'), digits.lastIndexOf(','));
  const decimal = last >= 0 && /^\d{1,2}$/.test(digits.slice(last + 1));
  const amount = Number(decimal ? `${digits.slice(0, last).replace(/[.,]/g, '')}.${digits.slice(last + 1)}` : digits.replace(/[.,]/g, ''));
  if (!Number.isFinite(amount)) return null;
  const code = s.match(/\b(USD|EUR|GBP|JPY|AUD|CAD|CHF|SEK|NOK|DKK|PLN|INR|BRL)\b/)?.[1];
  const symbol = Object.keys(SYMBOLS).sort((a, b) => b.length - a.length).find((k) => s.includes(k));
  return { amount, currency: code ?? (symbol ? SYMBOLS[symbol] : undefined) };
}

export interface PricingJsonLdOptions {
  /** What is sold: the product's or the studio's name. */
  name: string;
  site: SiteUrl;
  /** SoftwareApplication for an app or SaaS (the default), Product for a thing, Service for work by a studio. */
  type?: 'SoftwareApplication' | 'Product' | 'Service';
  /** The pricing page's path (default /pricing/). */
  path?: string;
  description?: string | null;
  /** A path or URL; recommended for a Product (the page's social card will do). */
  image?: string | null;
  /** The currency when a price names none (12, not €12). */
  currency?: string;
  /** SoftwareApplication: BusinessApplication, DeveloperApplication … (default BusinessApplication). */
  applicationCategory?: string;
  /** SoftwareApplication: Web, or the systems it runs on (default Web). */
  operatingSystem?: string;
  /** Monthly and yearly in the offer names (default: "monthly", "yearly"). */
  periodNames?: { monthly: string; yearly: string };
}

/** The plans as one SoftwareApplication, Product or Service with an Offer per shown price. */
export function pricingJsonLd(content: Pick<PricingContent, 'plans'>, opts: PricingJsonLdOptions) {
  const { name, site, type = 'SoftwareApplication', path = '/pricing/', description, image, currency, periodNames = { monthly: 'monthly', yearly: 'yearly' } } = opts;
  const url = absoluteUrl(path, site);
  const offers = content.plans.flatMap((plan) => {
    const prices = [
      { shown: plan.price, period: periodNames.monthly },
      { shown: plan.yearlyPrice, period: periodNames.yearly },
    ]
      .map((p) => ({ ...p, parsed: parsePrice(p.shown) }))
      .filter((p) => p.shown && p.parsed);
    return prices.map((p) =>
      compact({
        '@type': 'Offer',
        name: plan.yearlyPrice && prices.length > 1 ? `${plan.name}, ${p.period}` : plan.name,
        description: [plan.description, plan.period].filter(Boolean).join(' ') || undefined,
        price: p.parsed!.amount,
        priceCurrency: p.parsed!.currency ?? currency,
        url,
      }),
    );
  });
  return compact({
    '@context': 'https://schema.org',
    '@type': type,
    name,
    description,
    url,
    image: image ? absoluteUrl(image, site) : undefined,
    ...(type === 'SoftwareApplication' ? { applicationCategory: opts.applicationCategory ?? 'BusinessApplication', operatingSystem: opts.operatingSystem ?? 'Web' } : {}),
    ...(type === 'Product' ? { brand: { '@type': 'Brand', name } } : {}),
    ...(type === 'Service' ? { provider: organizationRef(site, name) } : {}),
    offers,
  });
}
