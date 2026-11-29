// From the generated sanity.ts of this section (the GROQ projection only, so the site needs no `sanity` package).
/** GROQ projection: a stored pricingSection block → PricingContent (types.ts), ready to spread into <Pricing />. */
export const pricingSectionProjection = `{ _type, _key, variant, tone, spacing, rules, eyebrow, heading, lead, yearlyNote, defaultPeriod, plans[]{ _key, name, description, price, yearlyPrice, period, featured, badge, action{ label, href, emphasis }, features }, rows[]{ _key, label, values }, groups[]{ _key, title, rows[]{ _key, label, values } }, note }`;
