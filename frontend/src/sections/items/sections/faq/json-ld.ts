// FAQPage structured data (schema.org) for a FAQ section's questions, as the text of a
// <script type="application/ld+json"> in the page head. Framework-free.
//   Astro:   <script type="application/ld+json" set:html={faqJsonLd(faq)} />
//   Next.js: <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faq) }} />
// The JSON is escaped for a script element: "<" becomes <, so an answer can't close the tag.
import type { FaqContent } from './types';

export function faqJsonLd(content: Pick<FaqContent, 'items'>): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer.replace(/\s*\n\s*\n\s*/g, '\n\n').trim() },
    })),
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
