import { Reveal } from '../components/Reveal';
import { homeContent } from '../content/home';

export function HomePage() {
  const { hero, services, work, about, whyChooseUs, contactSection } =
    homeContent;

  return (
    <main>
      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden pb-24 pt-20 sm:pb-32 sm:pt-28 lg:pb-40 lg:pt-36"
      >
        {/* Soft background gradient shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-[#3459D8]/18 via-[#6B48EF]/15 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[22rem] w-[22rem] rounded-full bg-gradient-to-tr from-[#243CA8]/12 via-[#3459D8]/10 to-transparent blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal immediate>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#3459D8]/15 bg-[#3459D8]/[0.04] px-4 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full gradient-bg"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#243CA8]">
                {hero.eyebrow}
              </span>
            </div>
          </Reveal>

          <Reveal immediate>
            <h1 className="font-display mt-8 max-w-4xl text-5xl font-bold leading-[0.98] tracking-[-0.04em] text-[#0D0F17] sm:text-7xl lg:text-[5.5rem]">
              Make Your Brand{' '}
              <span className="gradient-text">Matter.</span>
            </h1>
          </Reveal>

          <Reveal immediate>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#555B6E] sm:text-xl">
              {hero.subtitle}
            </p>
          </Reveal>

          <Reveal immediate>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center rounded-full bg-[#3459D8] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#3459D8]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#243CA8] hover:shadow-lg hover:shadow-[#3459D8]/30"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#0D0F17] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3459D8]/40 hover:text-[#3459D8]"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </Reveal>

          <div aria-hidden="true" className="gradient-divider mt-20 sm:mt-24" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#3459D8]">
                  {services.eyebrow}
                </p>
                <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold tracking-[-0.03em] text-[#0D0F17] sm:text-5xl">
                  {services.heading}
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-[#555B6E]">
                {services.intro}
              </p>
            </div>
          </Reveal>

          {/* 3 staggered offset cards */}
          <div className="mt-14 grid grid-cols-1 items-start gap-7 md:grid-cols-3 lg:gap-8">
            {services.items.map((service, idx) => {
              const offsetClass =
                idx === 1 ? 'md:mt-10' : idx === 2 ? 'md:mt-20' : '';
              return (
                <Reveal
                  key={service.number}
                  delayMs={idx * 90}
                  className={offsetClass}
                >
                  <article className="group relative flex h-full flex-col rounded-2xl border border-black/[0.08] bg-white p-8 shadow-[0_1px_2px_rgba(13,15,23,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#3459D8]/30 hover:shadow-[0_20px_40px_-15px_rgba(52,89,216,0.14)]">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl font-bold gradient-text">
                        {service.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#3459D8]/25 transition-colors duration-300 group-hover:bg-[#6B48EF]"
                      />
                    </div>

                    <h3 className="font-display mt-6 text-2xl font-bold text-[#0D0F17]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#555B6E]">
                      {service.description}
                    </p>

                    <div
                      aria-hidden="true"
                      className="gradient-divider my-6"
                    />

                    <ul className="space-y-3">
                      {service.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-3 text-sm text-[#0D0F17]/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-[2px] w-4 shrink-0 rounded-full gradient-bg"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Work Section */}
      <section id="work" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-black/[0.08] bg-[#FAFBFD] px-8 py-16 sm:px-14 sm:py-24">
              {/* Gradient blur accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-to-br from-[#3459D8]/20 via-[#6B48EF]/20 to-transparent blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gradient-to-tr from-[#243CA8]/15 via-[#6B48EF]/15 to-transparent blur-3xl"
              />
              {/* Top thin gradient bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] gradient-bg"
              />

              <div className="relative mx-auto max-w-2xl text-center">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#3459D8]">
                  {work.eyebrow}
                </p>
                <h2 className="font-display mt-4 text-3xl font-bold tracking-[-0.03em] text-[#0D0F17] sm:text-5xl">
                  {work.title}
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#555B6E] sm:text-lg">
                  {work.description}
                </p>
                <div className="mt-9">
                  <a
                    href={work.cta.href}
                    className="inline-flex items-center justify-center rounded-full bg-[#3459D8] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#3459D8]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#243CA8] hover:shadow-lg hover:shadow-[#3459D8]/30"
                  >
                    {work.cta.label}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#3459D8]">
                  {about.eyebrow}
                </p>
                <h2 className="font-display mt-3 text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#0D0F17] sm:text-5xl">
                  {about.heading}
                </h2>
                <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D0F17]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full gradient-bg"
                  />
                  <span>{about.locationBadge}</span>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delayMs={100}>
                <div className="space-y-5 text-base leading-relaxed text-[#555B6E] sm:text-lg">
                  {about.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <blockquote className="gradient-border-left mt-8 pl-6 py-1.5">
                  <p className="font-display text-xl font-medium leading-snug text-[#0D0F17] sm:text-2xl">
                    &ldquo;{about.quote}&rdquo;
                  </p>
                </blockquote>
              </Reveal>
            </div>
          </div>

          <div aria-hidden="true" className="gradient-divider mt-24" />
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#3459D8]">
              {whyChooseUs.eyebrow}
            </p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl font-bold tracking-[-0.03em] text-[#0D0F17] sm:text-5xl">
              {whyChooseUs.heading}
            </h2>
          </Reveal>

          <div className="mt-14">
            {whyChooseUs.items.map((item, idx) => (
              <Reveal key={item.number} delayMs={idx * 50}>
                <div className="gradient-divider" />
                <div className="group grid gap-4 py-7 transition-colors duration-200 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-9">
                  <div className="sm:col-span-2">
                    <span className="font-display text-lg font-bold gradient-text">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-xl font-bold text-[#0D0F17] transition-colors duration-200 group-hover:text-[#3459D8] sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-6">
                    <p className="text-sm leading-relaxed text-[#555B6E] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
            <div className="gradient-divider" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#3459D8]">
                {contactSection.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0D0F17] sm:text-5xl">
                {contactSection.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#555B6E] sm:text-lg">
                {contactSection.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {contactSection.cards.map((card, idx) => (
              <Reveal key={card.label} delayMs={idx * 80}>
                <a
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noopener noreferrer' : undefined}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.08] bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#3459D8]/35 hover:shadow-[0_20px_40px_-15px_rgba(52,89,216,0.14)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#3459D8]">
                        {card.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-6 rounded-full gradient-bg opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </div>
                    <p className="font-display mt-5 break-all text-lg font-bold text-[#0D0F17] transition-colors duration-200 group-hover:text-[#3459D8] sm:text-xl">
                      {card.value}
                    </p>
                  </div>
                  <p className="mt-6 text-xs font-medium text-[#555B6E]">
                    {card.hint} &rarr;
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
