import { postPath, posts } from './blog';
import { formatAreaList, industries, products, services, site } from './content';

/**
 * /llms.txt (https://llmstxt.org): a plain Markdown summary of the site for AI tools and agents,
 * generated at build time from the same content as the pages so it never goes stale.
 * Lighthouse's Agentic Browsing check needs an "# H1" line and at least one [text](url) link.
 */
export function llmsTxt(): string {
  const url = (path: string) => `${site.url}${path}`;
  const link = (title: string, path: string, text?: string) => `- [${title}](${url(path)})${text ? `: ${text}` : ''}`;
  const regions = site.serviceArea
    .map((area) => `${area.region} (${formatAreaList(area.counties)})`)
    .join(' and ');

  return [
    `# ${site.name}`,
    '',
    `> ${site.name} is a managed IT and cybersecurity provider based in Beaumont, Texas, serving organizations across ${regions}. Services include fully managed and co-managed IT, cybersecurity, security risk and compliance, business intelligence and managed AI, plus business computer hardware, security cameras, access control and VoIP phone systems.`,
    '',
    `Contact: ${site.phone}, ${site.email}. Office: ${site.address.join(', ')}. Hours: ${site.hours.label} (Central Time).`,
    '',
    '## Services',
    '',
    ...services.map((s) => link(s.title, s.path, s.text)),
    '',
    '## Industries',
    '',
    ...industries.map((i) => link(i.title, i.path, i.text)),
    '',
    '## Products',
    '',
    ...products.map((p) => link(p.title, p.path, p.text)),
    '',
    '## Company',
    '',
    link('Why Recon', '/about/', 'Who we are, how we work, and our leadership team.'),
    link('Contact', '/contact/', 'Phone, email, office location, and a contact form. Includes the full service area.'),
    link(
      'Free security checkup',
      '/free-security-checkup/',
      'A free, instant outside-in assessment of a business’s email, website, domain, internet-facing systems, software and breach exposure, scored out of 100.',
    ),
    link(
      'Assessment information',
      '/assessment-info/',
      'How the Technology & Cybersecurity Assessment is scored, and the data sources it draws on.',
    ),
    ...(posts.length ? [link('Blog', '/blog/', 'Practical IT and cybersecurity advice.')] : []),
    ...(posts.length ? ['', '## Blog posts', '', ...posts.map((p) => link(p.title, postPath(p), p.description))] : []),
    '',
    '## Optional',
    '',
    link('Privacy Policy', '/privacy-policy/'),
    link('Terms of Use', '/terms/'),
    '',
  ].join('\n');
}
