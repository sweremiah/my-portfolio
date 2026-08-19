"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function ContactSection() {
  const [formData, setFormData] = useState({ email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((previous) => ({ ...previous, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to send message");

      toast.success("Message sent. I’ll get back to you soon.");
      setFormData({ email: "", subject: "", message: "" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to send message");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#121512] px-6 py-8 sm:p-10">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#d8ff62]/10 blur-[90px]" />
        <div className="relative grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16">
          <div>
            <p className="section-label">06 — Contact</p>
            <h2 className="section-heading max-w-sm mb-5">Let&apos;s make something useful.</h2>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#a9afa2]">
              Have a project, opportunity, or idea in mind? Send a note and I&apos;ll get back to you within 24 hours.
            </p>

            <a href={`mailto:${profile.email}`} className="group mt-8 inline-flex items-center gap-3 text-[#e6eae0] hover:text-[#d8ff62] transition-colors">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] group-hover:border-[#d8ff62]/50 transition-colors"><Mail size={16} /></span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8f968b]">Email me directly</span>
                <span className="text-[14px]">{profile.email}</span>
              </span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a9cd42]">Your email</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required className="contact-input" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a9cd42]">Subject</label>
              <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="How can we work together?" required className="contact-input" />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-2">
              <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a9cd42]">Message</label>
              <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell me a little about your project or opportunity..." required rows={5} className="contact-input resize-none" />
            </div>
            <div className="sm:col-span-2 flex items-center justify-between gap-4 pt-1">
              <p className="font-mono text-[10px] text-[#6f766c]">All fields are required.</p>
              <button type="submit" className="btn-primary" disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send message"} <Send size={14} /></button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
