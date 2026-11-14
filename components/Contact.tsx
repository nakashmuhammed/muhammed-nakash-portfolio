"use client";

import { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiLinkedin,
  FiGithub,
  FiDownload,
  FiCheck,
  FiCopy,
  FiSend,
} from "react-icons/fi";
import { SiWhatsapp } from "react-icons/si";
import { profile } from "@/data/portfolio";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background radial accent */}
      <div className="pointer-events-none absolute -bottom-20 right-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionTitle
          badge="Contact"
          title="Ready to discuss your next"
          highlight="project or team opening?"
          description="I am actively seeking junior software developer opportunities in Dubai & the UAE. Available for immediate start."
        />

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Contact Info & Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card with Copy button */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-400">
                  <FiMail className="text-lg" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Email Address</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-xs sm:text-sm font-semibold text-white hover:text-emerald-400 transition truncate block"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.email, "email")}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:text-white transition"
                title="Copy email"
              >
                {copiedEmail ? <FiCheck className="text-emerald-400" /> : <FiCopy className="text-xs" />}
              </button>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
                  <FiPhone className="text-lg" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Phone &amp; WhatsApp</p>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="text-xs sm:text-sm font-semibold text-white hover:text-cyan-400 transition block font-mono"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-950/60 text-emerald-400 hover:bg-emerald-900 transition"
                  title="Chat on WhatsApp"
                >
                  <SiWhatsapp className="text-sm" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, "phone")}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:text-white transition"
                  title="Copy phone"
                >
                  {copiedPhone ? <FiCheck className="text-cyan-400" /> : <FiCopy className="text-xs" />}
                </button>
              </div>
            </div>

            {/* Location & Status Card */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700 text-emerald-400">
                <FiMapPin className="text-lg" />
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase text-slate-400">Location &amp; Availability</p>
                <p className="text-xs sm:text-sm font-semibold text-white">
                  Dubai, UAE · Available Immediately
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Ready for onsite, hybrid, or in-person technical interviews.
                </p>
              </div>
            </div>

            {/* Social & Resume Links */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 py-3 px-4 text-xs font-semibold text-slate-200 hover:text-white hover:border-slate-700 transition"
              >
                <FiLinkedin className="text-sm text-cyan-400" /> LinkedIn Profile
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 py-3 px-4 text-xs font-semibold text-slate-200 hover:text-white hover:border-slate-700 transition"
              >
                <FiGithub className="text-sm text-emerald-400" /> GitHub Code
              </a>
              <a
                href={profile.cv}
                download
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800/90 border border-slate-700 py-3 text-xs font-semibold text-white hover:bg-slate-750 transition"
              >
                <FiDownload className="text-emerald-400" /> Download Complete Resume (PDF)
              </a>
            </div>
          </div>

          {/* Right Column: Direct Inquiry Message Form */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-1">
              Send a Direct Message
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Fill out this quick form to send me an email directly. I typically respond within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Your Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. john@company.com"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-slate-300 mb-1.5">
                  Subject / Role Inquiry
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Junior Software Developer Opportunity in Dubai"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-slate-300 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about the role, technical stack, or project..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-slate-500 font-mono">
                  * Opens email client with prefilled details
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/25"
                >
                  <FiSend className="text-sm" />
                  {sent ? "Opening Mail..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
