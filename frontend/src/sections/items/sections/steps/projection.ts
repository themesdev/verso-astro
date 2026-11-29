// From the generated sanity.ts of this section (the GROQ projection only, so the site needs no `sanity` package).
/** GROQ projection: a stored stepsSection block → StepsContent (types.ts), ready to spread into <Steps />. */
export const stepsSectionProjection = `{ _type, _key, variant, tone, spacing, rules, eyebrow, heading, lead, steps[]{ _key, title, text, start, length }, "image": image{ "src": asset->url, "alt": coalesce(alt, ""), "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }, units, unitLabel }`;
