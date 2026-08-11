import { Cpu, Mail, ArrowUp } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/utils/constants/portfolio";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
    </svg>
  );
}

const Footer: IFooterComponent<IFooterProps> = (props) => {
  void props;

  return (
    <footer className="w-full border-t border-white/8 bg-[linear-gradient(180deg,rgba(5,9,20,0.92)_0%,rgba(3,7,18,1)_100%)] px-6 py-12 text-white/70 lg:px-12 font-mono">
      <div className="max-w-7xl mx-auto flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between border-b border-white/10 pb-8">
        {/* Brand Summary */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF]">
              <Cpu className="h-5 w-5" />
            </div>
            <span className="text-base font-extrabold text-white tracking-wider">
              {DEVELOPER_PROFILE.name}
            </span>
          </div>
          <p className="max-w-md text-xs text-white/60 leading-relaxed font-sans">
            {DEVELOPER_PROFILE.subtitle}
          </p>
        </div>

        {/* Quick Social Connections */}
        <div className="flex items-center gap-4 text-xs">
          <a
            href={DEVELOPER_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white hover:border-[#00F0FF]/40 hover:text-[#00F0FF] transition-all"
          >
            <GithubIcon className="h-4 w-4 text-[#00F0FF]" />
            <span>GITHUB</span>
          </a>

          <a
            href={DEVELOPER_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white hover:border-[#8B5CF6]/40 hover:text-[#8B5CF6] transition-all"
          >
            <LinkedinIcon className="h-4 w-4 text-[#8B5CF6]" />
            <span>LINKEDIN</span>
          </a>

          <a
            href={`mailto:${DEVELOPER_PROFILE.email}`}
            className="flex items-center gap-2 rounded-lg border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-4 py-2 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#030712] transition-all font-bold"
          >
            <Mail className="h-4 w-4" />
            <span>EMAIL</span>
          </a>
        </div>
      </div>

      {/* Bottom Telemetry & Scroll Top */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40">
        <div>
          © {new Date().getFullYear()} NGUYỄN BẢO TRUNG. BUILT WITH NEXT.JS 16, R3F & TAILWIND.
        </div>

        <a
          href="#hero"
          className="flex items-center gap-1.5 text-white/60 hover:text-[#00F0FF] transition-colors"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
};

export { Footer };
