// From the generated sanity.ts of this section (the GROQ projection only, so the site needs no `sanity` package).
/** GROQ projection: a stored featuresSection block → FeaturesContent (types.ts), ready to spread into <Features />. */
export const featuresSectionProjection = `{ _type, _key, variant, tone, spacing, rules, eyebrow, heading, lead, columns, items[]{ _key, icon, title, text, link{ label, href } }, "image": image{ "src": asset->url, "alt": coalesce(alt, ""), "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }, numbered }`;
