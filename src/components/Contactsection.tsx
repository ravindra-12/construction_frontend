import React, { useState } from 'react';

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const SERVICE_OPTIONS = [
  'Residential Construction',
  'Commercial Buildings',
  'Interior Design & Fit-Out',
  'Renovation & Remodeling',
  'Road & Infrastructure',
  'Consultation & Planning',
];

const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-[#f7f6f3] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionBadge>Get In Touch</SectionBadge>
            <h2 className="font-display text-5xl leading-[0.95] tracking-tight text-[#1a1a1a] sm:text-6xl">
              Contact Us
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#666]  lg:text-right">
            Have a project in mind? Share your requirements and we'll get back to you within 24 hours.
          </p>
        </div>

        {/* Main Card Grid */}
        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">

          {/* ── Left Column (Info + Map stacked) ── */}
          <div className="flex flex-col gap-6">

            {/* Info Panel */}
            <div className="flex flex-col gap-8 rounded-2xl border border-[#e8e4dc] bg-white px-8 py-9 shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
              <div>
                <h3 className="font-display text-2xl text-[#1a1a1a]">Reach Us Directly</h3>
                <p className="mt-2 text-sm leading-7 text-[#888]">
                  Visit our office, call us, or drop an email. We're always happy to discuss your project.
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <InfoRow icon={<PhoneIcon />} label="Phone">
                  <a href="tel:+919876543210" className="text-[#555] hover:text-[#c47f1a] transition">
                    +91 98765 43210
                  </a>
                </InfoRow>
                <InfoRow icon={<MailIcon />} label="Email">
                  <a href="mailto:info@yourcompany.com" className="text-[#555] hover:text-[#c47f1a] transition">
                    info@yourcompany.com
                  </a>
                </InfoRow>
                <InfoRow icon={<PinIcon />} label="Office">
                  <span className="text-[#555]">Indiranagar, Bengaluru,<br />Karnataka — 560038</span>
                </InfoRow>
                <InfoRow icon={<ClockIcon />} label="Working Hours">
                  <span className="text-[#555]">Mon – Sat: 9:00 AM – 7:00 PM</span>
                </InfoRow>
              </div>

              <div className="h-px bg-[#ede9e0]" />

              {/* Social */}
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#aaa]">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {['Facebook', 'Instagram', 'LinkedIn', 'YouTube'].map((s) => (
                    <a
                      key={s}
                      href="#"
                      aria-label={s}
                      className="grid h-10 w-10 place-items-center rounded-lg border border-[#e0dbd0] text-[#aaa] shadow-sm transition hover:border-[#d89b36] hover:text-[#c47f1a] hover:shadow-md"
                    >
                      <SocialIcon name={s} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Map Panel */}
            {/* <div className="overflow-hidden rounded-2xl border border-[#e8e4dc] shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
              <div className="flex items-center gap-2 border-b border-[#e8e4dc] bg-white px-5 py-3">
                <PinIcon color="#c47f1a" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#888]">
                  Our Location — Bengaluru
                </span>
              </div>
              <iframe
                title="Office Location – Bengaluru"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.843506791711!2d77.63840997486737!3d12.978094587345946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16a7b3c22e3b%3A0x8d6a1b5f2c4e7a9d!2sIndiranagar%2C%20Bengaluru%2C%20Karnataka%20560038!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin"
                width="100%"
                height="240"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div> */}
          </div>

          {/* ── Right: Form Panel ── */}
          <div className="rounded-2xl border border-[#e8e4dc] bg-white px-8 py-9 shadow-[0_4px_24px_rgba(0,0,0,0.07)] lg:px-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center gap-5 py-16 text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full border border-[#d89b36]/40 bg-[#d89b36]/10 text-[#c47f1a]">
                  <CheckIcon />
                </div>
                <h3 className="font-display text-3xl text-[#1a1a1a]">Message Sent!</h3>
                <p className="max-w-xs text-sm leading-7 text-[#888]">
                  Thank you for reaching out. Our team will contact you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', phone: '', email: '', service: '', message: '' });
                  }}
                  className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c47f1a] underline underline-offset-4 hover:text-[#1a1a1a] transition"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <div className="mb-7">
                  <h3 className="font-display text-2xl text-[#1a1a1a]">Send Us a Message</h3>
                  <p className="mt-1.5 text-sm text-[#999]">
                    Fill in the form below and we'll respond promptly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full Name" required>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Phone Number" required>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className={inputCls}
                      />
                    </Field>
                  </div>

                  <Field label="Email Address">
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </Field>

                  <Field label="Service Required" required>
                    <div className="relative">
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        required
                        className={`${inputCls} appearance-none pr-10`}
                      >
                        <option value="" disabled>Select a service</option>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      {/* Custom chevron */}
                      <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#bbb]">
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </span>
                    </div>
                  </Field>

                  <Field label="Message / Project Details" required>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Briefly describe your project, location, timeline, or any specific requirements..."
                      className={`${inputCls} resize-none`}
                    />
                  </Field>

                  {/* Trust note */}
                  <p className="text-xs text-[#bbb]">
                    🔒 Your information is kept private and never shared.
                  </p>

                  <button
                    type="submit"
                    className="group mt-1 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#171717] px-8 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#c47f1a] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
                  >
                    Send Message
                    <ArrowRightIcon />
                  </button>
                </form>
              </>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

/* ── Helpers ── */
const inputCls =
  'w-full rounded-xl border border-[#e0dbd0] bg-[#faf9f7] px-4 py-3 text-sm text-[#1a1a1a] placeholder:text-[#c0bbb0] outline-none transition focus:border-[#d89b36] focus:ring-2 focus:ring-[#d89b36]/20 focus:bg-white';

const Field: React.FC<{ label: string; required?: boolean; children: React.ReactNode }> = ({
  label, required, children,
}) => (
  <div className="flex flex-col gap-2">
    <label className="text-xs font-bold uppercase tracking-[0.18em] text-[#999]">
      {label}
      {required && <span className="ml-1 text-[#d89b36]">*</span>}
    </label>
    {children}
  </div>
);

const InfoRow: React.FC<{ icon: React.ReactNode; label: string; children: React.ReactNode }> = ({
  icon, label, children,
}) => (
  <div className="flex items-start gap-4">
    <div className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#f0e8d8] bg-[#fdf6ec] text-[#c47f1a] shadow-sm">
      {icon}
    </div>
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#bbb]">{label}</p>
      <div className="mt-1 text-sm leading-6">{children}</div>
    </div>
  </div>
);

const SectionBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-4 flex items-center gap-3">
    <span className="h-0.5 w-8 bg-[#d89b36]" />
    <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#c47f1a]">{children}</span>
  </div>
);

/* ── Icons ── */
const ArrowRightIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.8.7A2 2 0 0 1 22 16.9Z" />
  </svg>
);
const MailIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 7 10-7" />
  </svg>
);
const PinIcon: React.FC<{ color?: string }> = ({ color }) => (
  <svg width="18" height="18" fill="none" stroke={color || 'currentColor'} strokeWidth="2" viewBox="0 0 24 24">
    <path d="M12 21s-8-7.3-8-12a8 8 0 1 1 16 0c0 4.7-8 12-8 12Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);
const ClockIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);
const CheckIcon = () => (
  <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const SocialIcon: React.FC<{ name: string }> = ({ name }) => {
  const icons: Record<string, React.ReactNode> = {
    Facebook: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
    Instagram: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" /></svg>,
    LinkedIn: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>,
    YouTube: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22.5 6.5a2.8 2.8 0 0 0-2-2C18.9 4 12 4 12 4s-6.9 0-8.5.5a2.8 2.8 0 0 0-2 2C1 8.1 1 12 1 12s0 3.9.5 5.5a2.8 2.8 0 0 0 2 2C5.1 20 12 20 12 20s6.9 0 8.5-.5a2.8 2.8 0 0 0 2-2C23 15.9 23 12 23 12s0-3.9-.5-5.5Z" /><polygon points="10,15 16,12 10,9" fill="currentColor" stroke="none" /></svg>,
  };
  return <>{icons[name]}</>;
};

export default ContactSection;