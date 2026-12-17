import { Link } from 'react-router';
import { Icon, type IconName } from '../components/Icon';
import { FaqList } from '../components/Sections';
import { Seo } from '../components/Seo';
import { site } from '../content';
import { pageMeta } from '../seo';

/**
 * What the checkup looks at: the scoring areas on /assessment-info/, heaviest first.
 * Describe what is checked, never the services or data sources behind it.
 */
const checks: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'mail',
    title: 'Email security',
    text: 'Whether your domain’s email authentication (SPF, DKIM and DMARC) stops criminals from sending email that looks like it came from you, and whether your mail records are set up correctly.',
  },
  {
    icon: 'lock',
    title: 'Website and certificate security',
    text: 'Your website’s security certificate (the padlock in the browser) and the security settings on its public pages.',
  },
  {
    icon: 'shield',
    title: 'Potential vulnerability exposure',
    text: 'Software we can see on your public systems, compared against published vulnerabilities, including ones known to be actively exploited.',
  },
  {
    icon: 'globe',
    title: 'Domain and DNS security',
    text: 'How your DNS is set up, and your domain’s public registration details, such as when it’s due to expire. A lapsed domain takes your website and email down with it.',
  },
  {
    icon: 'network',
    title: 'External infrastructure security',
    text: 'The internet-facing systems tied to your business, such as servers and remote access, and what they expose to the public.',
  },
  {
    icon: 'layers',
    title: 'Software lifecycle management',
    text: 'Whether the software we can see is still supported and receiving security updates, or has reached end of life.',
  },
  {
    icon: 'users',
    title: 'Breach exposure',
    text: 'Whether email addresses at your domain have turned up in known data breaches, which can put accounts at risk.',
  },
];

const steps = [
  {
    title: 'Enter your domain',
    text: 'Tell us your business website and where to send your report. The form takes about a minute.',
  },
  {
    title: 'See your results',
    text: 'Your score out of 100 and your findings appear right away, in plain English, and a copy is emailed to you.',
  },
  {
    title: 'Fix what matters',
    text: 'Use the recommendations on your own, or have us walk through them with you. Either way, there’s no obligation.',
  },
];

const promises = ['Instant results', 'No software or access needed', 'No cost, no obligation'];

const checkupFaqs = [
  {
    question: 'Is the security checkup really free?',
    answer:
      'Yes. There’s no cost, no contract and no obligation. If you’d like help with what the checkup finds, we’re happy to talk, but that’s entirely up to you.',
  },
  {
    question: 'How long does it take?',
    answer:
      'About a minute to fill out the form. Your results appear as soon as the checkup finishes, and a copy is sent to the email address you provide.',
  },
  {
    question: 'Do you need access to our network or accounts?',
    answer:
      'No. The checkup uses only information that anyone on the internet can see: your domain, your email settings, your website and other systems that face the public. There’s nothing to install and no passwords to share.',
  },
  {
    question: 'Will it affect our website or email?',
    answer:
      'No. We never log in to anything, test passwords or try to break in. Nothing on your network is touched, and nothing is installed.',
  },
  {
    question: 'Is this a full security audit?',
    answer:
      'No. It’s a preliminary, outside-in look and a starting point for a conversation. Much of what keeps a business safe can’t be seen from outside, such as backups, the computers your team uses, how accounts are protected and how your staff are trained. We look at those together when we meet.',
  },
  {
    question: 'How is the score calculated?',
    answer:
      'Seven security areas each count for a share of a score out of 100, and every finding is weighed by how serious it is and how sure we are of it. Systems run by other companies, and checks that couldn’t be completed, are never held against you. Our assessment information page explains the full method.',
  },
  {
    question: 'Can I check any domain?',
    answer:
      'Please check only a domain you’re authorized to, such as your own business’s. The form asks you to confirm that before the checkup runs.',
  },
  {
    question: 'What do you do with my information?',
    answer:
      'We use your details to send your results and to follow up about them, as described in our Privacy Policy. You’ll only receive our security tips by email if you choose to.',
  },
];

export default function SecurityCheckupPage() {
  return (
    <>
      <Seo meta={pageMeta.securityCheckup} />

      <section className="hero-grid relative overflow-hidden bg-[#101211] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <p className="eyebrow text-white/55">Free security checkup</p>
          <h1 className="mt-7 max-w-5xl font-display text-[clamp(3.2rem,7.5vw,7rem)] leading-[.9] tracking-[-.06em]">
            How secure is your business online?
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/62 sm:text-xl">
            Get a free, outside-in look at your company’s technology and cybersecurity: email, website, domain and
            the systems you expose to the internet. Enter your website and see your score out of 100 right away, with
            practical ways to improve it.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={site.securityCheckupUrl} className="button button-light">
              Check my business <Icon name="arrow" className="size-4" />
            </a>
            <a href="#what-we-check" className="button button-ghost">
              See what we check
            </a>
          </div>
          <ul className="mt-14 grid max-w-2xl gap-5 border-t border-white/15 pt-6 sm:grid-cols-3">
            {promises.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-white/75">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white text-black">
                  <Icon name="check" className="size-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="what-we-check" className="scroll-mt-24 bg-[#dfe0dc] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1344px]">
          <div className="section-heading">
            <p className="eyebrow">What we check</p>
            <h2>The parts of your security anyone can see.</h2>
            <p>
              Attackers often start with what’s public: a domain that’s easy to impersonate, outdated software, or a
              system left open to the internet. The checkup looks at the same things across seven areas, so you can fix
              them first.
            </p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {checks.map((item) => (
              <article key={item.title} className="rounded-[1.75rem] bg-white p-8 lg:p-10">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#111312] text-white">
                  <Icon name={item.icon} />
                </span>
                <h3 className="mt-9 font-display text-2xl tracking-tight">{item.title}</h3>
                <p className="mt-4 leading-7 text-black/58">{item.text}</p>
              </article>
            ))}
            <article className="relative flex flex-col rounded-[1.75rem] bg-[#111312] p-8 text-white lg:p-10">
              <span className="grid size-12 place-items-center rounded-2xl bg-white text-[#111312]">
                <Icon name="chart" />
              </span>
              <h3 className="mt-9 font-display text-2xl tracking-tight">
                <Link to="/assessment-info/" className="card-link">
                  Your score out of 100
                </Link>
              </h3>
              <p className="mt-4 leading-7 text-white/62">
                Each area counts for a share of one score, shown with coverage and confidence so you know how far to rely
                on it.
              </p>
              <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-bold">
                How scoring works <Icon name="arrow" className="size-4" />
              </span>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="section-shell">
          <div className="section-heading">
            <p className="eyebrow">How it works</p>
            <h2>Results in minutes, not days.</h2>
          </div>
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-[1.75rem] bg-[#f4f4f1] p-8 lg:p-10">
                <span aria-hidden="true" className="font-display text-5xl tracking-[-.04em] text-black/50">
                  0{index + 1}
                </span>
                <h3 className="mt-8 font-display text-2xl tracking-tight">{step.title}</h3>
                <p className="mt-3 leading-7 text-black/58">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-12 rounded-[2.5rem] bg-[#111312] px-7 py-14 text-white sm:px-12 sm:py-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-20 lg:p-16">
          <div>
            <p className="eyebrow text-white/50">Safe and non-intrusive</p>
            <h2 className="mt-6 font-display text-4xl leading-none tracking-[-.04em] sm:text-5xl">
              It only looks at what’s already public.
            </h2>
            <div className="mt-7 space-y-5 leading-8 text-white/62">
              <p>
                The checkup uses only information that anyone on the internet can see. We never log in to anything,
                test passwords or try to break in. Nothing on your network is touched, and nothing is installed.
              </p>
              <p>
                Want a deeper look inside your environment? Our{' '}
                <Link to="/cybersecurity/" className="font-semibold text-white underline underline-offset-4">
                  cybersecurity services
                </Link>{' '}
                cover your devices, accounts and network.
              </p>
            </div>
          </div>
          <ul className="grid content-center gap-4">
            {['No software to install', 'No passwords or network access', 'Nothing on your network touched', 'No cost and no obligation'].map(
              (point) => (
                <li key={point} className="flex items-center gap-4 rounded-2xl bg-white/[.06] px-5 py-4 font-semibold">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-black">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {point}
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      <section className="section-shell !pt-0 grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Questions</p>
          <h2 className="mt-5 font-display text-4xl leading-none tracking-[-.04em] sm:text-5xl">Security checkup FAQs</h2>
          <div className="mt-9 flex flex-col items-start gap-4">
            <Link to="/assessment-info/" className="text-link">
              How the score is calculated <Icon name="arrow" className="size-4" />
            </Link>
            <Link to="/contact/" className="text-link">
              Ask us something else <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
        <FaqList items={checkupFaqs} idPrefix="checkup-faq" />
      </section>

      <section className="bg-[#d8dad5]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:px-12 lg:py-24">
          <div>
            <p className="eyebrow">Free and instant</p>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(3rem,6vw,6rem)] leading-[.9] tracking-[-.055em]">
              See where you stand today.
            </h2>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a href={site.securityCheckupUrl} className="button button-dark">
              Start my free checkup <Icon name="arrow" className="size-4" />
            </a>
            <a href={site.phoneHref} className="button button-outline">
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
