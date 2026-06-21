"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate form
    if (!formData.email || !formData.subject || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      toast.success("Message sent! I'll get back to you soon.");
      setFormData({ email: "", subject: "", message: "" });
      onClose();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to send message';
      toast.error(errorMessage);
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
            style={{
              backdropFilter: "blur(4px)",
            }}
          />

          {/* Chat Modal - Bottom Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-4 right-4 z-50 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              height: "600px",
            }}
          >
            {/* Chat Header */}
            <div
              className="px-6 py-4 flex items-center justify-between"
              style={{
                borderBottom: "1px solid var(--border)",
                background: "var(--surface-2)",
              }}
            >
              <div>
                <h3 className="text-heading text-ink" style={{ color: "var(--ink)" }}>
                  Let's talk!
                </h3>
                <p className="text-caption" style={{ color: "var(--ink-3)" }}>
                  I usually reply within 24 hours
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 transition-colors hover:opacity-70"
                style={{
                  color: "var(--ink-3)",
                }}
                aria-label="Close chat"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Chat Body - Form */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {/* Email Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-medium" style={{ color: "var(--ink-2)" }}>
                  Your email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="rounded-lg border px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg)",
                    color: "var(--ink)",
                    "--tw-ring-color": "var(--accent)",
                  } as React.CSSProperties}
                />
              </div>

              {/* Subject Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs font-medium" style={{ color: "var(--ink-2)" }}>
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  required
                  className="rounded-lg border px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg)",
                    color: "var(--ink)",
                    "--tw-ring-color": "var(--accent)",
                  } as React.CSSProperties}
                />
              </div>

              {/* Message Input */}
              <div className="flex flex-col gap-2 flex-1">
                <label htmlFor="message" className="text-xs font-medium" style={{ color: "var(--ink-2)" }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message here..."
                  required
                  className="rounded-lg border px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2 resize-none flex-1"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg)",
                    color: "var(--ink)",
                    "--tw-ring-color": "var(--accent)",
                  } as React.CSSProperties}
                />
              </div>
            </form>

            {/* Chat Footer - Buttons */}
            <div
              className="px-6 py-4 flex gap-2"
              style={{
                borderTop: "1px solid var(--border)",
                background: "var(--surface-2)",
              }}
            >
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--ink)",
                  border: "1px solid var(--border)",
                }}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                onClick={(e) => handleSubmit(e as any)}
                type="submit"
                className="flex-1 rounded-lg px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
                style={{
                  background: "var(--accent)",
                }}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
