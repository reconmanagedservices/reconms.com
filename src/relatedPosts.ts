import { posts, type PostMeta } from './blog';
import { industries, products, services } from './content';

/**
 * Blog posts shown under "From the blog" on each service, industry and product page, by page
 * path (up to three, most relevant first). Posts that aren't published yet are skipped, so a
 * scheduled post can be listed here ahead of its date. The same list gives each post its
 * "Related services" links.
 */
const relatedPostSlugs: Record<string, string[]> = {
  '/managed/': [
    'what-is-included-in-managed-it-services',
    'managed-it-services-cost-southeast-texas',
    'why-proactive-it-monitoring-matters',
  ],
  '/comanaged/': [
    'local-vs-national-it-support-beaumont-tx',
    'how-to-choose-it-support-company-beaumont-tx',
    'questions-before-signing-it-services-agreement',
  ],
  '/cybersecurity/': [
    'malware-can-now-build-itself-inside-your-browser-is-your-business-prepared',
    'critical-wordpress-vulnerabilities-are-being-actively-exploited-is-your-website-protected',
    'why-your-employees-shouldnt-have-administrator-access-to-their-computers',
  ],
  '/security-risk-compliance/': [
    'business-backup-disaster-recovery-beaumont-tx',
    'how-to-verify-backups-can-be-restored',
    'should-employees-use-personal-devices-for-work',
  ],
  '/business-intelligence/': [
    'what-happens-to-your-data-when-you-cancel-a-cloud-service',
    'small-business-it-budget-what-to-include-and-how-to-plan-it',
  ],
  '/ai/': ['who-can-see-what-your-ai-note-taker-records', 'what-happens-to-your-data-when-you-cancel-a-cloud-service'],

  '/industries/manufacturing/': [
    'how-long-business-computers-last-and-when-to-replace-them',
    'why-proactive-it-monitoring-matters',
    'business-backup-disaster-recovery-beaumont-tx',
  ],
  '/industries/construction-industrial-contractors/': [
    'should-employees-use-personal-devices-for-work',
    'why-guest-wi-fi-should-be-separate-from-your-business-network',
    'how-long-business-computers-last-and-when-to-replace-them',
  ],
  '/industries/transportation-logistics/': [
    'why-proactive-it-monitoring-matters',
    'microsoft-365-outage-business-continuity',
    'business-backup-disaster-recovery-beaumont-tx',
  ],
  '/industries/professional-services/': [
    'who-can-see-what-your-ai-note-taker-records',
    'should-employees-use-personal-devices-for-work',
    'critical-wordpress-vulnerabilities-are-being-actively-exploited-is-your-website-protected',
  ],
  '/industries/financial-services/': [
    'why-your-employees-shouldnt-have-administrator-access-to-their-computers',
    'malware-can-now-build-itself-inside-your-browser-is-your-business-prepared',
    'how-to-verify-backups-can-be-restored',
  ],
  '/industries/healthcare/': [
    'how-to-verify-backups-can-be-restored',
    'who-can-see-what-your-ai-note-taker-records',
    'why-guest-wi-fi-should-be-separate-from-your-business-network',
  ],
  '/industries/nonprofits/': [
    'small-business-it-budget-what-to-include-and-how-to-plan-it',
    'managed-it-services-cost-southeast-texas',
    'still-on-windows-10-heres-why-youre-putting-your-business-at-risk',
  ],
  '/industries/local-government/': [
    'still-on-windows-10-heres-why-youre-putting-your-business-at-risk',
    'business-backup-disaster-recovery-beaumont-tx',
    'microsoft-365-outage-business-continuity',
  ],
  '/industries/public-safety/': [
    'business-backup-disaster-recovery-beaumont-tx',
    'why-proactive-it-monitoring-matters',
    'microsoft-365-outage-business-continuity',
  ],
  '/products/computer-hardware/': [
    'how-long-business-computers-last-and-when-to-replace-them',
    'still-on-windows-10-heres-why-youre-putting-your-business-at-risk',
  ],
};

/** Fallback service for posts no page lists, by category. */
const categoryService: Record<string, string> = {
  Security: '/cybersecurity/',
  AI: '/ai/',
};

const bySlug = new Map(posts.map((post) => [post.slug, post]));

/** Published posts to show on a service, industry or product page. */
export function relatedPostsFor(path: string): PostMeta[] {
  return (relatedPostSlugs[path] ?? []).map((slug) => bySlug.get(slug)).filter((post) => post !== undefined);
}

const pages = [...services, ...industries, ...products];

/** Service, industry and product pages that list this post (up to three), for links on the post. */
export function relatedPagesFor(post: PostMeta): { title: string; path: string }[] {
  const listed = Object.entries(relatedPostSlugs)
    .filter(([, slugs]) => slugs.includes(post.slug))
    // Services first, then industries and products; earlier in a list means more relevant.
    .sort(([a, slugsA], [b, slugsB]) => {
      const rank = (p: string) => (p.startsWith('/industries/') ? 1 : p.startsWith('/products/') ? 2 : 0);
      return rank(a) - rank(b) || slugsA.indexOf(post.slug) - slugsB.indexOf(post.slug);
    })
    .map(([path]) => path);
  const fallback = categoryService[post.category ?? ''] ?? '/managed/';
  const paths = [...new Set([...listed, fallback])].slice(0, 3);
  return paths
    .map((path) => pages.find((page) => page.path === path))
    .filter((page) => page !== undefined)
    .map((page) => ({ title: page.title, path: page.path }));
}

/** Other posts to suggest after a post: same category first, then the newest. */
export function morePostsLike(post: PostMeta, count = 3): PostMeta[] {
  const others = posts.filter((other) => other.slug !== post.slug);
  const same = others.filter((other) => other.category && other.category === post.category);
  return [...new Set([...same, ...others])].slice(0, count);
}
