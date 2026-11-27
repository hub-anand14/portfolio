import { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Code2,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

export default function Contact3D() {
  const { links, contactForm } = portfolioData;
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', mailtoHref: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Hi Anand,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()}\n(${formData.email.trim()})`
    );
    return `mailto:${links.email}?subject=${subject}&body=${body}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const mailtoHref = buildMailtoHref();
    const hasConfiguredEndpoint = Boolean(contactForm?.endpoint?.trim());

    if (!hasConfiguredEndpoint) {
      window.location.href = mailtoHref;
      setStatus({
        type: 'mailto',
        message: 'Your email client has been opened with your message pre-filled.',
        mailtoHref,
      });
      setFormData(INITIAL_FORM);
      return;
    }

    setStatus({ type: 'submitting', message: '', mailtoHref: '' });

    try {
      const res = await fetch(contactForm.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      if (!res.ok) throw new Error('Failed');

      setStatus({
        type: 'success',
        message: 'Message sent! Thank you for reaching out.',
        mailtoHref: '',
      });
      setFormData(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        message: 'Could not reach the email service. Use the direct email link below.',
        mailtoHref,
      });
    }
  };

  return (
    <section id="contact" className="relative w-full overflow-hidden">
      {/* Exact thatayush.com Rotated Hero Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-no-repeat"
          style={{
            backgroundImage: 'url(/hero-bg.webp)',
            backgroundPosition: 'center center',
            transform: 'rotate(180deg)',
            transformOrigin: 'center center',
          }}
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/55" />
        <div className="absolute top-0 left-0 right-0 h-32 sm:h-40 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
      </div>

      {/* Subtle Noise Overlay */}
      <div className="noise-overlay absolute inset-0 z-[1] opacity-[0.03] pointer-events-none mix-blend-overlay" />

      {/* Vertical Dashed Rails */}
      <div className="absolute inset-0 pointer-events-none z-[2]" aria-hidden="true">
        <div className="relative h-full max-w-6xl mx-auto">
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] left-2 sm:left-4" />
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] right-2 sm:right-4" />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 lg:py-24 pb-32">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs uppercase tracking-[0.25em] mb-4 sm:mb-5 text-white/40">
            Contact
          </p>
          <h2 className="font-instrument text-3xl sm:text-5xl md:text-6xl italic text-white">
            Let&apos;s work
            <br />
            <span className="not-italic font-medium">together.</span>
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Status Indicator */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-xs uppercase tracking-[0.2em] text-white/55">
              Open for opportunities
            </span>
            <span className="text-white/20 mx-1">·</span>
            <span className="text-xs text-white/40">Replies within 24h</span>
          </div>

          {/* Form matching thatayush.com exact inputs & button */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4 mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[9px] uppercase tracking-[0.2em] text-white/40 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-3 py-3 border-2 border-dashed border-white/40 text-white placeholder-white/25 text-sm focus:outline-none focus:border-white/65 transition-colors bg-transparent"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[9px] uppercase tracking-[0.2em] text-white/40 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@email.com"
                  className="w-full px-3 py-3 border-2 border-dashed border-white/40 text-white placeholder-white/25 text-sm focus:outline-none focus:border-white/65 transition-colors bg-transparent"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[9px] uppercase tracking-[0.2em] text-white/40 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                className="w-full px-3 py-3 border-2 border-dashed border-white/40 text-white placeholder-white/25 text-sm focus:outline-none focus:border-white/65 transition-colors resize-none bg-transparent"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            {status.type !== 'idle' && status.type !== 'submitting' && (
              <div
                className={`p-3.5 border border-dashed text-xs flex items-start gap-2.5 ${
                  status.type === 'error'
                    ? 'border-red-400/50 text-red-300'
                    : 'border-emerald-400/50 text-emerald-300'
                }`}
              >
                {status.type === 'error' ? (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <p>{status.message}</p>
                  {status.mailtoHref && (
                    <a
                      href={status.mailtoHref}
                      className="inline-flex items-center gap-1 underline hover:text-white font-mono"
                    >
                      Open Email Client <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="group w-full flex items-center justify-center gap-3 py-3.5 border-2 border-dashed border-white/55 text-white text-sm hover:bg-white/10 hover:border-white/80 transition-colors duration-300 disabled:opacity-50 cursor-pointer"
            >
              <span>{status.type === 'submitting' ? 'Sending...' : 'Send message'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>

          {/* Connect Bar matching thatayush.com */}
          <div className="border-t border-dashed border-white/20 pt-8 space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <span className="text-[9px] uppercase tracking-[0.3em] text-white/35">
                Connect
              </span>
              <div className="flex items-center gap-1.5">
                <a
                  href={`mailto:${links.email}`}
                  aria-label="Email"
                  title={links.email}
                  className="p-2.5 border border-white/15 text-white/50 hover:text-white hover:border-white/40 transition-colors duration-300"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title={links.linkedinHandle}
                  className="p-2.5 border border-white/15 text-white/50 hover:text-white hover:border-white/40 transition-colors duration-300"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title={links.githubHandle}
                  className="p-2.5 border border-white/15 text-white/50 hover:text-white hover:border-white/40 transition-colors duration-300"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  title={links.leetcodeHandle}
                  className="p-2.5 border border-white/15 text-white/50 hover:text-white hover:border-white/40 transition-colors duration-300"
                >
                  <Code2 className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs text-white/45 font-mono">
              <a href={`mailto:${links.email}`} className="hover:text-white transition-colors truncate">
                {links.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-white/50 hover:text-white transition-colors shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
