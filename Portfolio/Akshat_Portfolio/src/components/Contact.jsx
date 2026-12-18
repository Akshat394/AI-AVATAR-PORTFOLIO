import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";
import MiniWebGLField from "./MiniWebGLField";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, text: "" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: null, text: "" });

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: "error", text: "Please fill in your name, email, and message." });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      window.location.href = `mailto:${PROFILE.email}?subject=Inquiry from ${encodeURIComponent(
        form.name
      )}&body=${encodeURIComponent(form.message)}`;
      setStatus({ type: "success", text: "Opening your email client." });
      return;
    }

    setLoading(true);
    emailjs
      .send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          to_name: PROFILE.name,
          from_email: form.email,
          to_email: PROFILE.email,
          message: form.message,
          reply_to: form.email,
        },
        publicKey
      )
      .then(
        () => {
          setLoading(false);
          setStatus({ type: "success", text: "Message sent. I will reply shortly." });
          setForm({ name: "", email: "", message: "" });
        },
        () => {
          setLoading(false);
          setStatus({
            type: "error",
            text: `Could not send via EmailJS. Email ${PROFILE.email} directly.`,
          });
        }
      );
  };

  return (
    <section id="contact" className="py-24 px-5 sm:px-8">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Display CTA */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              GET IN TOUCH
            </span>
            <h2 className="mt-3 font-display font-bold text-5xl sm:text-7xl leading-[0.95] tracking-[-0.04em] text-ink uppercase">
              Let&apos;s build
              <br />
              something
              <br />
              <span className="text-accent">real.</span>
            </h2>

            <div className="mt-6 max-w-[240px] opacity-85">
              <MiniWebGLField variant="sphere" heightClass="h-36" />
            </div>
          </div>

          <div className="mt-10 space-y-4 border-t border-white/[0.1] pt-6">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-sm text-ink">{PROFILE.email}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted hover:text-accent transition-colors"
              >
                {copied ? (
                  <>
                    <FiCheck className="w-3.5 h-3.5 text-accent" />
                    <span className="text-accent">COPIED</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="w-3.5 h-3.5" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            <div className="font-mono text-xs text-muted">
              {PROFILE.phone} · {PROFILE.location}
            </div>

            <div className="pt-2 flex flex-wrap gap-6">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-muted hover:text-accent transition-colors"
                >
                  <span>{s.label}</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Borderless Underline Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-8">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-2">
              01 / YOUR NAME
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Jane Doe"
              className="w-full bg-transparent border-b border-white/20 py-3 text-base text-ink placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-2">
              02 / EMAIL ADDRESS
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="jane@company.com"
              className="w-full bg-transparent border-b border-white/20 py-3 text-base text-ink placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-2">
              03 / MESSAGE
            </label>
            <textarea
              rows={4}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about the role, project, or research..."
              className="w-full bg-transparent border-b border-white/20 py-3 text-base text-ink placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors resize-none"
            />
          </div>

          {status.text && (
            <div
              className={`font-mono text-xs ${
                status.type === "success" ? "text-accent" : "text-red-400"
              }`}
            >
              {status.text}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-ink text-obsidian font-mono text-xs font-semibold uppercase tracking-widest hover:bg-accent transition-colors disabled:opacity-60"
          >
            <span>{loading ? "SENDING..." : "SEND MESSAGE"}</span>
            <FiArrowUpRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
