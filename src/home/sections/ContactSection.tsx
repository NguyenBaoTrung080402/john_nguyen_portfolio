"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, Send, Sparkles } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/utils/constants/portfolio";
import { TerminalConsole } from "@/components/portfolio/TerminalConsole";
import { ThreeCanvas } from "@/components/portfolio/ThreeCanvas";

const ContactSection: IContactSectionComponent<IContactSectionProps> = (props) => {
  const { className } = props;

  const [state, setState] = useState<IContactSectionState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    isSubmitting: false,
    isSuccess: false,
    errorMessage: "",
    copiedEmail: false,
  });

  const { name, email, message, isSubmitting, isSuccess, copiedEmail } = state;

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
    }
    setState((prev) => ({ ...prev, copiedEmail: true }));
    setTimeout(() => {
      setState((prev) => ({ ...prev, copiedEmail: false }));
    }, 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setState((prev) => ({ ...prev, isSubmitting: true, isSuccess: false }));
    setTimeout(() => {
      setState((prev) => ({
        ...prev,
        isSubmitting: false,
        isSuccess: true,
        name: "",
        email: "",
        subject: "",
        message: "",
      }));
    }, 1500);
  };

  return (
    <section
      id="contact"
      className={`relative py-24 px-6 lg:px-12 bg-transparent border-t border-white/10 ${className ?? ""}`}
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header with Beacon Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center font-mono">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2 text-xs text-neutral-400 uppercase tracking-widest">
              <Sparkles className="h-4 w-4" />
              <span>05 // DIRECT COMMUNICATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              INITIATE CONTACT.
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl font-sans">
              Have a product vision, an engineering role, or a complex application to build? Let&apos;s build something exceptional.
            </p>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <ThreeCanvas mode="beacon" />
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Email & Interactive Terminal Console */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl glass-panel p-8 space-y-6 border border-white/10">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest block">
                DIRECT EMAIL CHANNEL
              </span>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-white/10 bg-[#0A0A0A]">
                <div className="flex items-center gap-3 font-mono text-sm text-white">
                  <Mail className="h-5 w-5 text-white" />
                  <span className="font-bold">{DEVELOPER_PROFILE.email}</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-mono font-bold text-[#050505] hover:bg-neutral-200 transition-all cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-xs text-neutral-400 font-mono space-y-1">
                <p>• Location: {DEVELOPER_PROFILE.location}</p>
                <p>• Availability: Full-Time / Contract / Product Architecture</p>
              </div>
            </div>

            {/* Interactive CLI Console */}
            <TerminalConsole />
          </div>

          {/* Right Column: Direct Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 rounded-2xl glass-panel p-8 sm:p-10 space-y-6 border border-white/10"
          >
            <div className="space-y-1 font-mono">
              <span className="text-xs text-neutral-400 uppercase tracking-widest">
                SEND DIRECT MESSAGE
              </span>
              <h3 className="text-xl font-bold text-white">Let&apos;s discuss your project</h3>
            </div>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl border border-white/20 bg-white/5 p-6 text-center space-y-3"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#050505]">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="text-base font-bold text-white font-mono">MESSAGE TRANSMITTED</h4>
                <p className="text-xs text-neutral-300 font-sans">
                  Thank you for reaching out. Nguyễn Bảo Trung will respond to your email promptly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                <div className="space-y-1.5">
                  <label className="text-neutral-400 uppercase tracking-wider block">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    placeholder="e.g. Satoshi Nakamoto"
                    className="w-full rounded-xl border border-white/10 bg-[#0A0A0A] p-3 text-white placeholder-neutral-600 outline-none focus:border-white transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-neutral-400 uppercase tracking-wider block">
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    placeholder="satoshi@bitcoin.org"
                    className="w-full rounded-xl border border-white/10 bg-[#0A0A0A] p-3 text-white placeholder-neutral-600 outline-none focus:border-white transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-neutral-400 uppercase tracking-wider block">
                    PROJECT MESSAGE / INQUIRY
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    placeholder="Describe your product goals, role opportunity, or project details..."
                    className="w-full rounded-xl border border-white/10 bg-[#0A0A0A] p-3 text-white placeholder-neutral-600 outline-none focus:border-white transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white p-4 font-bold text-[#050505] uppercase tracking-wider hover:bg-neutral-200 transition-all shadow-lg active:scale-98 cursor-pointer disabled:opacity-50"
                >
                  <span>{isSubmitting ? "TRANSMITTING..." : "SEND TRANSMISSION"}</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export { ContactSection };
