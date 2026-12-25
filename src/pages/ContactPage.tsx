import { useState, type FormEvent } from 'react';
import { Reveal } from '../components/Reveal';
import { contactPageContent } from '../content/contact';
import { siteContent } from '../content/site';

export function ContactPage() {
  const { eyebrow, heading, subtitle, form, directChat } = contactPageContent;

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState('');
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const lines = [
      'Hi Viwix Media! I would like to start a project.',
      '',
      `*Name:* ${name.trim()}`,
      `*Email / WhatsApp:* ${contact.trim()}`,
      `*Service Needed:* ${service}`,
      ...(budget ? [`*Budget Range:* ${budget}`] : []),
      `*Project Details:* ${details.trim()}`,
    ];

    const message = encodeURIComponent(lines.join('\n'));
    const whatsappHref = `https://wa.me/${siteContent.contactInfo.whatsappNumber}?text=${message}`;
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  const directHiHref = `https://wa.me/${siteContent.contactInfo.whatsappNumber}?text=${encodeURIComponent(
    directChat.prefillText
  )}`;

  return (
    <main className="relative overflow-hidden py-16 sm:py-24">
      {/* Soft background gradient blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-0 h-[26rem] w-[26rem] rounded-full bg-gradient-to-br from-[#3459D8]/15 via-[#6B48EF]/12 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-6 lg:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#3459D8]/15 bg-[#3459D8]/[0.04] px-4 py-1.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full gradient-bg"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#243CA8]">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-display mt-6 text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-[#0D0F17] sm:text-6xl">
            {heading}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#555B6E] sm:text-lg">
            {subtitle}
          </p>
        </Reveal>

        <Reveal delayMs={100}>
          <form
            onSubmit={handleSubmit}
            className="mt-12 space-y-6 rounded-3xl border border-black/[0.08] bg-white p-7 shadow-[0_8px_30px_rgba(13,15,23,0.04)] sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D0F17]"
                >
                  {form.nameLabel}
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={form.namePlaceholder}
                  className="mt-2.5 w-full rounded-xl border border-black/12 bg-[#FAFBFD] px-4 py-3 text-sm text-[#0D0F17] placeholder:text-[#555B6E]/60 transition-colors focus:border-[#3459D8] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-contact"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D0F17]"
                >
                  {form.contactLabel}
                </label>
                <input
                  id="enquiry-contact"
                  name="contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={form.contactPlaceholder}
                  className="mt-2.5 w-full rounded-xl border border-black/12 bg-[#FAFBFD] px-4 py-3 text-sm text-[#0D0F17] placeholder:text-[#555B6E]/60 transition-colors focus:border-[#3459D8] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-service"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D0F17]"
                >
                  {form.serviceLabel}
                </label>
                <select
                  id="enquiry-service"
                  name="service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-2.5 w-full rounded-xl border border-black/12 bg-[#FAFBFD] px-4 py-3 text-sm text-[#0D0F17] transition-colors focus:border-[#3459D8] focus:bg-white focus:outline-none"
                >
                  <option value="" disabled>
                    {form.servicePlaceholder}
                  </option>
                  {form.serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-budget"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D0F17]"
                >
                  {form.budgetLabel}
                </label>
                <select
                  id="enquiry-budget"
                  name="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-2.5 w-full rounded-xl border border-black/12 bg-[#FAFBFD] px-4 py-3 text-sm text-[#0D0F17] transition-colors focus:border-[#3459D8] focus:bg-white focus:outline-none"
                >
                  <option value="">{form.budgetPlaceholder}</option>
                  {form.budgetOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-details"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D0F17]"
              >
                {form.detailsLabel}
              </label>
              <textarea
                id="enquiry-details"
                name="details"
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={form.detailsPlaceholder}
                className="mt-2.5 w-full resize-y rounded-xl border border-black/12 bg-[#FAFBFD] px-4 py-3 text-sm text-[#0D0F17] placeholder:text-[#555B6E]/60 transition-colors focus:border-[#3459D8] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[#3459D8] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#3459D8]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#243CA8] hover:shadow-lg hover:shadow-[#3459D8]/30 sm:w-auto"
              >
                {form.submitLabel}
              </button>
            </div>
          </form>
        </Reveal>

        {/* Simple "Prefer to just say hi?" block */}
        <Reveal delayMs={160}>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-black/[0.08] bg-[#FAFBFD] p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0D0F17]">
                {directChat.heading}
              </h2>
              <p className="mt-1 text-sm text-[#555B6E]">
                {directChat.description}
              </p>
            </div>
            <a
              href={directHiHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-[#0D0F17] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3459D8]/40 hover:text-[#3459D8]"
            >
              {directChat.buttonLabel}
            </a>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
