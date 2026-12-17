import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Icon, type IconName } from '../components/Icon';
import { Seo } from '../components/Seo';
import { site } from '../content';
import { pageMeta } from '../seo';

/**
 * /assessment-info/: how the Technology & Cybersecurity Assessment (the free security checkup)
 * is scored, and the data it can draw on. Linked from assessment reports, so keep the numbers
 * here in step with the CRM's scoring method (currently version 2).
 */

const areas: [area: string, share: number][] = [
  ['Email security', 25],
  ['Website and certificate security', 21],
  ['Potential vulnerability exposure', 17],
  ['Domain and DNS security', 17],
  ['External infrastructure security', 8],
  ['Software lifecycle management', 8],
  ['Breach exposure', 4],
];

const credit: [level: string, value: number][] = [
  ['Passes', 100],
  ['Improvement recommended', 70],
  ['Warning', 40],
  ['High priority', 15],
  ['Critical', 0],
];

const certainty: [finding: string, counts: string][] = [
  ['Confirmed finding', 'In full'],
  ['Likely finding', '85%'],
  ['Possible finding', '60%'],
  ['A potential vulnerability, or a finding that still needs to be verified', 'A further 75%'],
  ['A finding on a system we can’t confidently tie to your business', '50%'],
  ['An observation more than six months old', '75%'],
  ['An observation more than a year old', '50%'],
];

const notHeldAgainst: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'server',
    title: 'Systems run by other companies',
    text: 'Content delivery networks, shared hosting, hosting companies and email providers are responsible for securing their own systems. We report them for context but never score them against you.',
  },
  {
    icon: 'clipboard',
    title: 'Checks we couldn’t complete',
    text: 'A check that couldn’t be answered, or that doesn’t apply to you, is never counted against you. It lowers the coverage instead.',
  },
  {
    icon: 'check',
    title: 'Findings set aside on review',
    text: 'Anything our team marks as a false positive, resolved or inaccurate is removed from the score.',
  },
];

const ranges = [
  { range: '85 to 100', label: 'Strong', className: 'bg-[#dbe8dc]' },
  { range: '65 to 84', label: 'Room to improve', className: 'bg-[#f0e7cf]' },
  { range: 'Below 65', label: 'Needs attention', className: 'bg-[#f2dcd6]' },
];

const sources: { name: string; href?: string; text: ReactNode }[] = [
  {
    name: 'CISA Known Exploited Vulnerabilities',
    href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
    text: 'Known exploited vulnerability data from the CISA KEV Catalog.',
  },
  { name: 'Domain registration (RDAP)', text: 'Registration data from the registries’ RDAP services.' },
  { name: 'endoflife.date', href: 'https://endoflife.date', text: 'Lifecycle data from endoflife.date.' },
  {
    name: 'FIRST EPSS',
    href: 'https://www.first.org/epss',
    text: 'EPSS scores from FIRST.org. EPSS estimates the probability that a published vulnerability will be exploited in the wild within the next 30 days.',
  },
  {
    name: 'Have I Been Pwned',
    href: 'https://haveibeenpwned.com',
    text: (
      <>
        Breach data from Have I Been Pwned (
        <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener" className="underline underline-offset-2">
          CC BY 4.0
        </a>
        ).
      </>
    ),
  },
  { name: 'Netlas', href: 'https://netlas.io', text: 'Infrastructure data from Netlas.io.' },
  {
    name: 'NIST National Vulnerability Database',
    href: 'https://nvd.nist.gov',
    text: 'This product uses the NVD API but is not endorsed or certified by the NVD.',
  },
];

function SectionTitle({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="scroll-mt-28">
        {title}
      </h2>
    </div>
  );
}

export default function AssessmentInfoPage() {
  const maxShare = Math.max(...areas.map(([, share]) => share));

  return (
    <>
      <Seo meta={pageMeta.assessmentInfo} />

      <section className="hero-grid relative overflow-hidden bg-[#101211] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <nav aria-label="Breadcrumb">
            <ol className="eyebrow text-white/55">
              <li>
                <Link to="/free-security-checkup/" className="hover:text-white">
                  Free security checkup
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/80">
                Assessment information
              </li>
            </ol>
          </nav>
          <h1 className="mt-7 max-w-5xl font-display text-[clamp(2.9rem,6.5vw,6.2rem)] leading-[.92] tracking-[-.06em]">
            About your Technology &amp; Cybersecurity Assessment
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-white/62 sm:text-xl">
            Your assessment is a preliminary, outside-in look at your business’s technology. It uses only information
            that anyone on the internet can see: your domain, your email settings, your website and other systems that
            face the public. We never log in to anything, test passwords or try to break in. Nothing on your network is
            touched, and nothing is installed.
          </p>
        </div>
      </section>

      <section className="section-shell grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
        <div>
          <p className="eyebrow">What it covers</p>
          <h2 className="mt-5 font-display text-4xl leading-[.98] tracking-[-.04em] sm:text-6xl">
            A starting point, not a full audit.
          </h2>
        </div>
        <div className="space-y-7 text-lg leading-8 text-black/62">
          <p>
            It is a starting point for a conversation, not a full security audit. Much of what keeps a business safe
            can’t be seen from outside, such as backups, the computers your team uses, how accounts are protected and
            how your staff are trained. We look at those together when we meet.
          </p>
          <nav aria-label="On this page" className="flex flex-wrap gap-2 pt-2 text-sm font-semibold text-[#111312]">
            {[
              ['Areas and weights', '#areas'],
              ['Checks within an area', '#checks'],
              ['How sure we are', '#certainty'],
              ['What isn’t held against you', '#not-held-against-you'],
              ['Coverage and confidence', '#coverage'],
              ['Score ranges', '#score-ranges'],
              ['Data sources', '#data-sources'],
            ].map(([label, href]) => (
              <a key={href} href={href} className="rounded-full border border-black/15 px-4 py-2 hover:border-black hover:bg-white">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="bg-[#dfe0dc] px-5 py-20 sm:px-8 lg:px-12 lg:py-28" aria-labelledby="areas">
        <div className="mx-auto grid max-w-[1344px] gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionTitle eyebrow="How the score is calculated" title="Areas and weights" id="areas" />
            <p className="mt-6 max-w-md leading-7 text-black/62">
              The score is out of 100. It is built from several security areas, and each area counts for a share of the
              total.
            </p>
            <p className="mt-4 max-w-md leading-7 text-black/62">
              If nothing could be checked in an area, that area is left out and the others are rebalanced. Missing
              information never lowers your score.
            </p>
          </div>
          <div className="rounded-[1.75rem] bg-white p-6 sm:p-10">
            <table className="w-full text-left">
              <caption className="sr-only">Share of the score for each security area</caption>
              <thead className="text-xs font-bold tracking-[.14em] text-black/50 uppercase">
                <tr>
                  <th scope="col" className="pb-4 font-bold">
                    Area
                  </th>
                  <th scope="col" className="pb-4 text-right font-bold">
                    Share of the score
                  </th>
                </tr>
              </thead>
              <tbody>
                {areas.map(([area, share]) => (
                  <tr key={area} className="border-t border-black/10">
                    <th scope="row" className="py-4 pr-4 font-normal">
                      <span className="block font-semibold">{area}</span>
                      <span aria-hidden="true" className="mt-2.5 block h-1.5 rounded-full bg-black/[.07]">
                        <span className="block h-full rounded-full bg-[#111312]" style={{ width: `${(share / maxShare) * 100}%` }} />
                      </span>
                    </th>
                    <td className="py-4 text-right align-top font-display text-2xl tracking-tight">{share}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-shell" aria-labelledby="checks">
        <SectionTitle eyebrow="Scoring" title="Checks within an area" id="checks" />
        <p className="mt-6 max-w-2xl leading-7 text-black/62">
          Each area is made up of individual checks. A check that passes earns full credit. A concern earns partial
          credit, depending on how serious it is:
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {credit.map(([level, value]) => (
            <li key={level} className="rounded-[1.5rem] bg-white p-6">
              <span className="block font-display text-4xl tracking-[-.04em]">{value}%</span>
              <span className="mt-3 block font-semibold">{level}</span>
              <span aria-hidden="true" className="mt-5 block h-1.5 rounded-full bg-black/[.07]">
                <span className="block h-full rounded-full bg-[#111312]" style={{ width: `${value}%` }} />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl leading-7 text-black/62">
          An area’s score is the credit its checks earned out of the most they could have earned. If more than one source
          reports the same issue, it counts only once.
        </p>
      </section>

      <section className="bg-white" aria-labelledby="certainty">
        <div className="section-shell grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionTitle eyebrow="Confidence in each finding" title="How sure we are" id="certainty" />
            <p className="mt-6 max-w-md leading-7 text-black/62">A concern lowers the score according to how sure we are of it.</p>
            <p className="mt-4 max-w-md leading-7 text-black/62">
              A published security advisory for software we observed is treated as a potential vulnerability, never a
              confirmed one, until a person verifies it.
            </p>
          </div>
          <table className="w-full text-left">
            <caption className="sr-only">How much a concern counts, by how sure we are of it</caption>
            <thead className="text-xs tracking-[.14em] text-black/50 uppercase">
              <tr>
                <th scope="col" className="pb-4 font-bold">
                  Finding
                </th>
                <th scope="col" className="pb-4 text-right font-bold">
                  Counts at
                </th>
              </tr>
            </thead>
            <tbody>
              {certainty.map(([finding, counts]) => (
                <tr key={finding} className="border-t border-black/10">
                  <th scope="row" className="py-4 pr-6 font-normal leading-7 text-black/75">
                    {finding}
                  </th>
                  <td className="py-4 text-right align-top font-semibold whitespace-nowrap">{counts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-shell" aria-labelledby="not-held-against-you">
        <SectionTitle eyebrow="Fair scoring" title="What isn’t held against you" id="not-held-against-you" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {notHeldAgainst.map((item) => (
            <article key={item.title} className="rounded-[1.75rem] bg-white p-8 lg:p-10">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#111312] text-white">
                <Icon name={item.icon} />
              </span>
              <h3 className="mt-9 font-display text-2xl tracking-tight">{item.title}</h3>
              <p className="mt-4 leading-7 text-black/58">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell !pt-0" aria-labelledby="coverage">
        <div className="grid gap-12 rounded-[2.5rem] bg-[#111312] px-7 py-14 text-white sm:px-12 sm:py-16 lg:grid-cols-2 lg:gap-20 lg:p-16">
          <div>
            <p className="eyebrow text-white/50">Beside your score</p>
            <h2 id="coverage" className="mt-6 scroll-mt-40 font-display text-4xl leading-none tracking-[-.04em] sm:text-5xl">
              Coverage and confidence
            </h2>
            <p className="mt-7 leading-8 text-white/62">Two measures appear beside your score:</p>
            <dl className="mt-6 space-y-5 leading-7">
              <div>
                <dt className="font-semibold">Coverage</dt>
                <dd className="text-white/62">How many of the checks that apply to you could be completed.</dd>
              </div>
              <div>
                <dt className="font-semibold">Confidence</dt>
                <dd className="text-white/62">How far the score can be relied on.</dd>
              </div>
            </dl>
            <p className="mt-6 leading-7 text-white/62">Confidence describes how reliable the score is, not how much risk you face.</p>
          </div>
          <ul className="grid content-center gap-4">
            {[
              ['High', 'At least 80% of checks completed, and what was scored at least 90% certain.'],
              ['Medium', 'At least 50% completed and 70% certain.'],
              ['Low', 'Anything below that.'],
            ].map(([level, text]) => (
              <li key={level} className="rounded-2xl bg-white/[.06] px-6 py-5">
                <span className="block font-display text-xl tracking-tight">{level} confidence</span>
                <span className="mt-1.5 block leading-7 text-white/62">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-shell !pt-0" aria-labelledby="score-ranges">
        <SectionTitle eyebrow="Reading your score" title="Score ranges" id="score-ranges" />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {ranges.map((item) => (
            <li key={item.label} className={`rounded-[1.75rem] p-8 ${item.className}`}>
              <span className="block font-display text-4xl tracking-[-.04em]">{item.range}</span>
              <span className="mt-3 block text-lg font-semibold">{item.label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 max-w-3xl space-y-4 leading-7 text-black/62">
          <p>
            If fewer than half of the applicable checks could be completed, or confidence is low, the report is marked as
            a limited assessment. We don’t show a number that would be misleadingly high or low.
          </p>
          <p>
            The score reflects only what could be observed publicly on the day of the assessment.{' '}
            <em>Scoring method version 2.</em>
          </p>
        </div>
      </section>

      <section className="bg-[#dfe0dc] px-5 py-20 sm:px-8 lg:px-12 lg:py-28" aria-labelledby="data-sources">
        <div className="mx-auto grid max-w-[1344px] gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionTitle eyebrow="Where findings come from" title="Data sources" id="data-sources" />
            <p className="mt-6 max-w-md leading-7 text-black/62">
              Along with our own direct checks of your public DNS, email and website records, your assessment may draw on
              the sources below. A report includes only the sources that contributed to it.
            </p>
          </div>
          <ul className="grid gap-3">
            {sources.map((source) => (
              <li key={source.name} className="rounded-[1.25rem] bg-white px-6 py-5">
                <span className="block font-semibold">
                  {source.href ? (
                    <a href={source.href} rel="noopener" className="underline-offset-4 hover:underline">
                      {source.name}
                    </a>
                  ) : (
                    source.name
                  )}
                </span>
                <span className="mt-1 block leading-7 text-black/62">{source.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#d8dad5]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:px-12 lg:py-24">
          <div>
            <p className="eyebrow">Questions?</p>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,5vw,4.8rem)] leading-[.92] tracking-[-.055em]">
              Let’s go through it together.
            </h2>
            <p className="mt-6 max-w-2xl leading-7 text-black/62">
              If something in your report doesn’t look right, or you’d like to go through it together, contact Recon
              Managed Services. We’re happy to walk you through what we found and what it means for your business.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link to="/contact/" className="button button-dark">
              Contact us <Icon name="arrow" className="size-4" />
            </Link>
            <a href={site.phoneHref} className="button button-outline">
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
