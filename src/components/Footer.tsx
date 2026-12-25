import { siteContent } from '../content/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#0B0D14] text-white">
      {/* Subtle top gradient hairline */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#3459D8]/60 to-[#6B48EF]/60"
      />

      {/* Ambient gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#3459D8]/25 via-[#6B48EF]/20 to-[#243CA8]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a href="/#home" className="inline-flex items-center gap-3">
              <img
                src={siteContent.logo.smallSrc}
                alt={siteContent.logo.alt}
                width={38}
                height={38}
                loading="lazy"
                decoding="async"
                className="h-9 w-9 rounded-xl object-cover"
              />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {siteContent.brandName}
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              {siteContent.footer.description}
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-widest text-white/45">
              {siteContent.footer.locationLine}
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3 md:col-start-7">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {siteContent.navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/75 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/contact"
                  className="text-sm text-white/75 transition-colors duration-200 hover:text-white"
                >
                  Start a Project
                </a>
              </li>
            </ul>
          </div>

          {/* Connect column */}
          <div className="md:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              Connect
            </h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={siteContent.contactInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors duration-200 hover:text-white"
                >
                  <span>Instagram</span>
                  <span className="text-white/45">
                    ({siteContent.contactInfo.instagramHandle})
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={siteContent.contactInfo.emailHref}
                  className="break-all text-sm text-white/75 transition-colors duration-200 hover:text-white"
                >
                  {siteContent.contactInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={siteContent.contactInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/75 transition-colors duration-200 hover:text-white"
                >
                  {siteContent.contactInfo.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteContent.footer.copyrightPrefix}
          </p>
          <p>viwixmedia.in</p>
        </div>
      </div>
    </footer>
  );
}
