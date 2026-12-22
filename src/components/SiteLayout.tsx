import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { industries, navItems, products, services, site } from '../content';
import { postPath, posts } from '../blog';
import { BrandIcon, type Brand } from './BrandIcons';
import { Icon } from './Icon';

const socialLinks: { label: string; href: string; brand: Brand }[] = [
  { label: 'LinkedIn', href: site.linkedIn, brand: 'linkedin' },
  { label: 'Facebook', href: site.facebook, brand: 'facebook' },
  { label: 'Google', href: site.googleBusinessProfile, brand: 'google' },
];

// Dedicated service pages live outside /services/ (old URLs), but belong to the Services menu item.
const servicePaths = new Set(services.map((service) => service.path));
// Blog posts live at top-level URLs (/<slug>/) but belong to the Blog menu item.
const postPaths = new Set(posts.map(postPath));

const checkupPath = '/free-security-checkup/';

/** Hides the checkup bar for 30 days. index.html reads the same key before the first paint. */
function dismissCheckupBar() {
  document.documentElement.dataset.checkupBar = 'off';
  try {
    localStorage.setItem('recon:checkup-bar-dismissed', String(Date.now()));
  } catch {
    // Storage blocked (private mode): the bar stays hidden until the next page load.
  }
  document.querySelector<HTMLElement>('header a')?.focus();
}

/** Slim, dismissible offer above the header on every page except the checkup page itself. */
function CheckupBar() {
  return (
    <div className="checkup-bar bg-[#0a0b0b] text-white">
      <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-5 py-2 sm:px-8 lg:px-12">
        <p className="flex min-w-0 flex-1 items-center justify-center gap-2.5 text-center text-sm leading-6">
          <Icon name="shield" className="hidden size-4 shrink-0 text-white/60 sm:block" />
          <span>
            <strong className="font-semibold">Is your business secure online?</strong>
            <span className="hidden text-white/65 md:inline">
              {' '}
              See how your email, domain and website security hold up.
            </span>{' '}
            <Link
              to={checkupPath}
              className="inline-flex items-center gap-1 font-semibold whitespace-nowrap underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              Get your free checkup <Icon name="arrow" className="size-3.5" />
            </Link>
          </span>
        </p>
        <button
          type="button"
          onClick={dismissCheckupBar}
          aria-label="Dismiss the free security checkup message"
          className="grid size-8 shrink-0 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
        >
          <Icon name="x" className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  // On page change, start at the top — or at the linked section when the URL has a #hash.
  useEffect(() => {
    setMenuOpen(false);
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      target.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    // Only react to page changes; in-page #anchor clicks are left to the browser.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#f4f4f1] text-[#111312]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {pathname !== checkupPath && <CheckupBar />}

      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f4f4f1]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link to="/" aria-label={`${site.name} home`} className="shrink-0">
            <img
              src="/assets/recon-logo.png"
              alt={site.name}
              width={500}
              height={124}
              className="h-auto w-[190px] sm:w-[220px]"
            />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-9" aria-label="Primary navigation">
            {navItems.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `nav-link whitespace-nowrap ${isActive || (path === '/services/' && servicePaths.has(pathname)) || (path === '/blog/' && postPaths.has(pathname)) ? 'nav-link-active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a href={site.phoneHref} className="hidden text-sm font-semibold tracking-tight xl:inline">
              {site.phone}
            </a>
            <Link to="/contact/" className="button button-dark">
              Talk to an expert <Icon name="arrow" className="size-4" />
            </Link>
          </div>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-black/15 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} />
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="border-t border-black/10 bg-[#f4f4f1] px-5 py-6 lg:hidden">
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {navItems.map(([label, path]) => (
                <NavLink key={path} to={path} className="border-b border-black/10 py-4 text-lg font-semibold">
                  {label}
                </NavLink>
              ))}
              <a href={site.phoneHref} className="py-4 font-semibold">
                {site.phone}
              </a>
              <Link to="/contact/" className="button button-dark mt-2 justify-center">
                Talk to an expert <Icon name="arrow" className="size-4" />
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="bg-[#0a0b0b] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
          <div className="grid gap-12 border-b border-white/12 pb-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.4fr_1fr_1fr_1fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-3 xl:col-span-1">
              <Link to="/" aria-label={`${site.name} home`}>
                <img
                  src="/assets/recon-logo.png"
                  alt={site.name}
                  width={500}
                  height={124}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-[210px] brightness-0 invert"
                />
              </Link>
              <p className="mt-6 max-w-sm leading-7 text-white/45">
                Managed IT, cybersecurity, and technology strategy for organizations across Southeast Texas and Southwest
                Louisiana.
              </p>
              <div className="mt-6 flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    rel="me noopener"
                    aria-label={`${site.name} on ${social.label}`}
                    className="grid size-10 place-items-center rounded-full border border-white/20 text-white/75 hover:border-white hover:bg-white hover:text-[#0a0b0b]"
                  >
                    <BrandIcon brand={social.brand} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="footer-title">Explore</p>
              <div className="mt-5 grid gap-3 text-sm text-white/55">
                {navItems.map(([label, path]) => (
                  <Link key={path} to={path}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="footer-title">Services</p>
              <div className="mt-5 grid gap-3 text-sm text-white/55">
                {services.map((service) => (
                  <Link key={service.path} to={service.path}>
                    {service.shortName}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="footer-title">Industries</p>
              <div className="mt-5 grid gap-3 text-sm text-white/55">
                {industries.map((industry) => (
                  <Link key={industry.path} to={industry.path}>
                    {industry.shortName}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="footer-title">Products</p>
              <div className="mt-5 grid gap-3 text-sm text-white/55">
                {products.map((product) => (
                  <Link key={product.path} to={product.path}>
                    {product.shortName}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="footer-title">Connect</p>
              <div className="mt-5 grid gap-3 text-sm text-white/55">
                <a href={site.phoneHref}>{site.phone}</a>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <Link to={checkupPath}>Free security checkup</Link>
                <a href={site.customerPortal}>Customer portal</a>
                <a href={site.careers}>Careers</a>
              </div>
              <address className="mt-6 text-sm leading-6 text-white/55 not-italic">
                {site.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-3 text-sm leading-6 text-white/55">
                <span className="sr-only">Office hours: </span>
                Mon–Fri, 8 AM–5 PM
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-7 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:gap-x-5">
              <p suppressHydrationWarning>
                © {new Date().getFullYear()} {site.name}. All rights reserved.
              </p>
              <p>{site.securityLicense}</p>
            </div>
            <div className="flex gap-5">
              <Link to="/privacy-policy/">Privacy Policy</Link>
              <Link to="/terms/">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
