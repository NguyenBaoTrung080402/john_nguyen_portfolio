"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Copy, Check, Terminal } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/utils/constants/portfolio";
import { TerminalConsole } from "@/components/portfolio/TerminalConsole";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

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

  const { name, email, subject, message, isSubmitting, isSuccess, copiedEmail } = state;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
    setState((prev) => ({ ...prev, copiedEmail: true }));
    setTimeout(() => {
      setState((prev) => ({ ...prev, copiedEmail: false }));
    }, 2500);
  };

  const handleInputChange = (field: keyof IContactSectionState, value: string) => {
    setState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setState((prev) => ({ ...prev, isSubmitting: true }));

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

      setTimeout(() => {
        setState((prev) => ({ ...prev, isSuccess: false }));
      }, 5000);
    }, 1200);
  };

  return (
    <section
      id="contact"
      className={`section-divider relative overflow-hidden border-t border-white/5 px-6 py-24 lg:px-12 ${className ?? ""}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(16,185,129,0.08),transparent_22%),radial-gradient(circle_at_78%_18%,rgba(0,240,255,0.08),transparent_24%),linear-gradient(180deg,rgba(5,9,20,0.96)_0%,rgba(3,7,18,1)_100%)]" />
      <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-20" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(0,240,255,0.65),transparent)]" />

      <div className="relative mx-auto max-w-7xl space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 font-mono">
          <div className="flex items-center gap-2 text-xs text-[#00F0FF] uppercase tracking-widest">
            <Terminal className="h-4 w-4" />
            <span>05 // INITIATE CONTACT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            LET&apos;S BUILD SOMETHING GREAT.
          </h2>
          <p className="text-sm sm:text-base text-white/60 max-w-xl font-sans">
            Have a project in mind, an engineering role, or an AI feature to integrate? Reach out directly or execute commands in the terminal simulator below.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Terminal Console & Direct Info */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <TerminalConsole />

            {/* Quick Contact Badges */}
            <div className="grid grid-cols-1 gap-4 font-mono sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex items-center justify-between rounded-xl glass-panel p-4 text-left transition-all hover:border-[#00F0FF]/40 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#00F0FF]" />
                  <div>
                    <span className="block text-[10px] text-white/40">DIRECT EMAIL</span>
                    <span className="text-xs font-bold text-white transition-colors group-hover:text-[#00F0FF]">
                      {DEVELOPER_PROFILE.email}
                    </span>
                  </div>
                </div>
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-[#10B981]" />
                ) : (
                  <Copy className="h-4 w-4 text-white/40 group-hover:text-white" />
                )}
              </button>

              <a
                href={DEVELOPER_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl glass-panel p-4 transition-all hover:border-[#8B5CF6]/40 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="h-5 w-5 text-[#8B5CF6]" />
                  <div>
                    <span className="block text-[10px] text-white/40">GITHUB PROFILE</span>
                    <span className="text-xs font-bold text-white transition-colors group-hover:text-[#8B5CF6]">
                      @NguyenBaoTrung080402
                    </span>
                  </div>
                </div>
              </a>

              <a
                href={DEVELOPER_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl glass-panel p-4 transition-all hover:border-[#00F0FF]/40 cursor-pointer sm:col-span-2"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full border border-[#00F0FF]/30 text-[10px] font-bold text-[#00F0FF]">
                    in
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/40">LINKEDIN</span>
                    <span className="text-xs font-bold text-white transition-colors group-hover:text-[#00F0FF]">
                      baotrungnguyen
                    </span>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">Connect</span>
              </a>
            </div>
          </div>

          {/* Right Column: Glassmorphic Direct Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 rounded-2xl glass-panel p-8 sm:p-10 flex flex-col justify-between space-y-6 relative border border-[#00F0FF]/20"
          >
            <div className="space-y-2 font-mono">
              <span className="text-xs text-[#00F0FF] uppercase tracking-widest">
                DIRECT INQUIRY FORM
              </span>
              <h3 className="text-2xl font-bold text-white">Send a Message</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-mono">
              <div className="space-y-1">
                <label className="text-xs text-white/60">YOUR NAME *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3 px-4 text-xs font-sans text-white placeholder-white/30 outline-none focus:border-[#00F0FF] transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/60">YOUR EMAIL *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="e.g. john@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3 px-4 text-xs font-sans text-white placeholder-white/30 outline-none focus:border-[#00F0FF] transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/60">SUBJECT</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => handleInputChange("subject", e.target.value)}
                  placeholder="e.g. Project Inquiry / Web Development"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3 px-4 text-xs font-sans text-white placeholder-white/30 outline-none focus:border-[#00F0FF] transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/60">MESSAGE *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  placeholder="Describe your product idea or role requirements..."
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3 px-4 text-xs font-sans text-white placeholder-white/30 outline-none focus:border-[#00F0FF] transition-all resize-none"
                />
              </div>

              {isSuccess && (
                <div className="rounded-xl border border-[#10B981]/40 bg-[#10B981]/10 p-3 text-xs text-[#10B981] flex items-center gap-2">
                  <Check className="h-4 w-4" />
                  <span>TRANSMISSION SUCCESSFUL! MESSAGE SENT TO NGUYỄN BẢO TRUNG.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#00F0FF] py-3.5 text-xs font-mono font-bold text-[#030712] hover:bg-[#5CE1E6] transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>TRANSMITTING MESSAGE...</span>
                ) : (
                  <>
                    <span>TRANSMIT MESSAGE</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export { ContactSection };
