'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail,
  MapPin,
  Send,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
  Info,
} from 'lucide-react'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { portfolio } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon } from '@/components/ui/icons'

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

type ErrorState = Partial<Record<keyof FormState, string>>

const INITIAL: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<ErrorState>({})
  const [copied, setCopied] = useState(false)
  const [clientOpened, setClientOpened] = useState(false)

  const validate = (): boolean => {
    const errs: ErrorState = {}
    if (!form.name.trim()) errs.name = 'Please enter your full name.'
    if (!form.email.trim()) {
      errs.email = 'Please provide your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email format.'
    }
    if (!form.subject.trim()) errs.subject = 'Please specify a subject.'
    if (!form.message.trim()) {
      errs.message = 'Please provide a message.'
    } else if (form.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long.'
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleOpenMailClient = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const emailSubject = encodeURIComponent(
      `[Portfolio] ${form.subject} — from ${form.name}`
    )
    const emailBody = encodeURIComponent(
      `Hello Kishore,\n\nName: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\nMessage:\n${form.message}\n`
    )

    const mailtoUrl = `mailto:${portfolio.email}?subject=${emailSubject}&body=${emailBody}`
    window.location.href = mailtoUrl
    setClientOpened(true)
  }

  const handleCopyMessage = () => {
    if (!validate()) return

    const text = `To: ${portfolio.email}\nSubject: [Portfolio] ${form.subject} — from ${form.name}\nFrom: ${form.name} (${form.email})\n\nMessage:\n${form.message}`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)
  }

  const handleCopyEmailDirect = () => {
    navigator.clipboard.writeText(portfolio.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)
  }

  return (
    <Section id="contact" className="relative py-20" aria-label="Contact Section">
      <div className="relative z-10 mb-14">
        <SectionHeader
          label="Get in Touch"
          title={
            <>
              Let&apos;s{' '}
              <span className="font-editorial italic font-normal text-gradient">Connect.</span>
            </>
          }
          description="I'm open to software development opportunities, technical collaborations, and conversations about interesting projects."
        />
      </div>

      <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        {/* Left Column: Direct Info Cards */}
        <div className="flex flex-col space-y-4">
          {/* Email Card */}
          <div className="group relative overflow-hidden rounded-3xl liquid-glass-card p-6 shadow-2xl transition-all">
            {/* Subtle Ambient Reflections (Cyan & Purple Highlights matching Footer) */}
            <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] text-primary shadow-inner">
                <Mail className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Direct Inquiries
                </p>
                <a
                  href={`mailto:${portfolio.email}`}
                  className="mt-1 block truncate font-display text-sm sm:text-base font-bold text-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded outline-none"
                >
                  {portfolio.email}
                </a>
                <p className="mt-1 text-xs text-muted-foreground">
                  Quickest way to reach me for opportunities
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmailDirect}
              className="mt-4 liquid-glass-button inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium focus-visible:ring-2 focus-visible:ring-primary outline-none"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-secondary" />
                  <span>Copy Email Address</span>
                </>
              )}
            </button>
          </div>

          {/* Location Card */}
          <div className="relative overflow-hidden rounded-3xl liquid-glass-card p-6 shadow-2xl">
            {/* Subtle Ambient Reflections (Cyan & Purple Highlights matching Footer) */}
            <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] text-secondary shadow-inner">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Location &amp; Availability
                </p>
                <p className="mt-1 font-display text-base font-bold text-foreground">
                  {portfolio.location}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Open to remote, hybrid, and on-site opportunities
                </p>
              </div>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="relative overflow-hidden rounded-3xl liquid-glass-card p-6 shadow-2xl">
            {/* Subtle Ambient Reflections (Cyan & Purple Highlights matching Footer) */}
            <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <p className="relative z-10 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Profiles &amp; Code
            </p>
            <div className="relative z-10 mt-4 flex flex-wrap gap-3">
              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-button inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub Profile</span>
                <ExternalLink className="h-3 w-3 text-muted-foreground" />
              </a>

              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-button inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <LinkedinIcon className="h-4 w-4 text-[#0A66C2]" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 text-muted-foreground" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="relative overflow-hidden rounded-3xl liquid-glass-card p-6 sm:p-8 shadow-2xl">
          {/* Subtle Ambient Reflections (Cyan & Purple Highlights matching Footer) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="relative z-10 mb-6">
            <h3 className="font-display text-xl font-bold text-foreground">
              Send a Direct Message
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Fill out your message below. You can launch your system&apos;s email client with pre-filled details or copy the message to your clipboard for manual sending.
            </p>
          </div>

          <form onSubmit={handleOpenMailClient} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Kishore Saravanan"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary/60 focus:ring-2 focus:ring-primary/20 backdrop-blur-md"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle className="h-3 w-3" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="recruiter@company.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary/60 focus:ring-2 focus:ring-primary/20 backdrop-blur-md"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle className="h-3 w-3" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Software Development Opportunity / Technical Collaboration"
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary/60 focus:ring-2 focus:ring-primary/20 backdrop-blur-md"
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1 flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle className="h-3 w-3" />
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Hi Kishore, we'd like to discuss a software engineering opportunity with our team..."
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="w-full resize-none rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:border-primary/60 focus:ring-2 focus:ring-primary/20 backdrop-blur-md"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1 flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle className="h-3 w-3" />
                  {errors.message}
                </p>
              )}
            </div>

            {/* Notification alert on client launch */}
            <AnimatePresence>
              {clientOpened && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="rounded-2xl border border-primary/30 bg-primary/10 p-3.5 text-xs text-foreground/90 flex items-start gap-2.5"
                >
                  <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-primary">Email Client Prompted</p>
                    <p className="mt-0.5 text-muted-foreground">
                      Your default mail application has been opened with these details pre-filled. If no client launched, click &ldquo;Copy Message Details&rdquo; below to paste directly into your email provider.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Buttons: Open in Client vs Copy Message */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:brightness-110 focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <Send className="h-4 w-4" />
                <span>Open in Email Client</span>
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="liquid-glass-button inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-400">Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-secondary" />
                    <span>Copy Message Details</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  )
}
