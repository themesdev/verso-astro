// From the generated sanity.ts of this section (the GROQ projection only, so the site needs no `sanity` package).
/** GROQ projection: a stored logosSection block → LogosContent (types.ts), ready to spread into <Logos />. */
export const logosSectionProjection = `{ _type, _key, variant, tone, spacing, rules, heading, logos[]{ _key, name, "image": image{ "src": asset->url, "alt": coalesce(alt, ""), "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }, scale, href } }`;
