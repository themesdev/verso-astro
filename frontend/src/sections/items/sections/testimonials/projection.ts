// From the generated sanity.ts of this section (the GROQ projection only, so the site needs no `sanity` package).
/** GROQ projection: a stored testimonialsSection block → TestimonialsContent (types.ts), ready to spread into <Testimonials />. */
export const testimonialsSectionProjection = `{ _type, _key, variant, tone, spacing, rules, eyebrow, heading, lead, quotes[]{ _key, quote, name, role, "avatar": avatar{ "src": asset->url, "alt": coalesce(alt, ""), "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height } } }`;
