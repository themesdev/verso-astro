// The blocks a page's Sections field holds, as pageQuery returns them: each section's content plus Sanity's _type and
// _key, for the .astro sections (./PageBuilder.astro).
import type { HeroContent } from '../sections/items/sections/hero/types';
import type { PageHeaderContent } from '../sections/items/sections/page-header/types';
import type { LogosContent } from '../sections/items/sections/logos/types';
import type { FeaturesContent } from '../sections/items/sections/features/types';
import type { StepsContent } from '../sections/items/sections/steps/types';
import type { SplitContent } from '../sections/items/sections/split/types';
import type { MediaContent } from '../sections/items/sections/media/types';
import type { StatsContent } from '../sections/items/sections/stats/types';
import type { ContentContent } from '../sections/items/sections/content/types';
import type { PostsContent } from '../sections/items/sections/posts/types';
import type { TestimonialsContent } from '../sections/items/sections/testimonials/types';
import type { TeamContent } from '../sections/items/sections/team/types';
import type { PricingContent } from '../sections/items/sections/pricing/types';
import type { FaqContent } from '../sections/items/sections/faq/types';
import type { NewsletterContent } from '../sections/items/sections/newsletter/types';
import type { CtaContent } from '../sections/items/sections/cta/types';

export type SectionBlock =
  | (HeroContent & { _type: 'heroSection'; _key: string })
  | (PageHeaderContent & { _type: 'pageHeaderSection'; _key: string })
  | (LogosContent & { _type: 'logosSection'; _key: string })
  | (FeaturesContent & { _type: 'featuresSection'; _key: string })
  | (StepsContent & { _type: 'stepsSection'; _key: string })
  | (SplitContent & { _type: 'splitSection'; _key: string })
  | (MediaContent & { _type: 'mediaSection'; _key: string })
  | (StatsContent & { _type: 'statsSection'; _key: string })
  | (ContentContent & { _type: 'contentSection'; _key: string })
  | (PostsContent & { _type: 'postsSection'; _key: string })
  | (TestimonialsContent & { _type: 'testimonialsSection'; _key: string })
  | (TeamContent & { _type: 'teamSection'; _key: string })
  | (PricingContent & { _type: 'pricingSection'; _key: string })
  | (FaqContent & { _type: 'faqSection'; _key: string })
  | (NewsletterContent & { _type: 'newsletterSection'; _key: string })
  | (CtaContent & { _type: 'ctaSection'; _key: string });
