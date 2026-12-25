import { useState } from 'react';
import { siteContent } from '../content/site';

interface HeaderProps {
  currentPath: string;
}

export function Header({ currentPath }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    // On home page, smooth-scroll to hash target if present
    if (currentPath === '/' && href.startsWith('/#')) {
      const id = href.slice(2);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a
          href="/#home"
          onClick={() => handleNavClick('/#home')}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <img
            src={siteContent.logo.smallSrc}
            alt={siteContent.logo.alt}
            width={36}
            height={36}
            decoding="async"
            fetchPriority="high"
            className="h-9 w-9 rounded-xl object-cover shadow-sm transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#0D0F17]">
            {siteContent.brandName}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {siteContent.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleNavClick(item.href)}
              className="text-sm font-medium text-[#555B6E] transition-colors duration-200 hover:text-[#0D0F17]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={siteContent.headerCta.href}
            className="rounded-full bg-[#3459D8] px-5 py-2 text-sm font-medium text-white shadow-sm shadow-[#3459D8]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#243CA8] hover:shadow-md hover:shadow-[#3459D8]/30"
          >
            {siteContent.headerCta.label}
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 text-[#0D0F17] transition-colors hover:bg-black/5 md:hidden"
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-4 flex-col gap-1.5">
            <span
              className={`h-0.5 w-full bg-current transition-transform duration-200 ${
                mobileOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`h-0.5 w-full bg-current transition-opacity duration-200 ${
                mobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`h-0.5 w-full bg-current transition-transform duration-200 ${
                mobileOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-black/[0.06] bg-white px-6 py-5 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {siteContent.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-base font-medium text-[#0D0F17] transition-colors hover:text-[#3459D8]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={siteContent.headerCta.href}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#3459D8] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#243CA8]"
            >
              {siteContent.headerCta.label}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
