"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal, CornerDownLeft } from "lucide-react";
import { DEVELOPER_PROFILE, PROJECTS_DATA } from "@/utils/constants/portfolio";

const TerminalConsole: ITerminalConsoleComponent<ITerminalConsoleProps> = (props) => {
  const { className } = props;
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const [state, setState] = useState<ITerminalConsoleState>({
    inputCommand: "",
    history: [
      {
        id: "sys_init",
        command: "sys --version",
        output: "TRUNG.DEV CLI v3.6.0 (Hanoi UTC+7) - All systems nominal. Type 'help' for commands.",
        type: "system",
      },
    ],
    isProcessing: false,
  });

  const { inputCommand, history } = state;

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setState((prev) => ({ ...prev, inputCommand: val }));
  };

  const executeCommand = (cmdStr: string) => {
    const cmd = cmdStr.trim().toLowerCase();
    if (!cmd) return;

    let output = "";
    let type: "system" | "user" | "error" | "success" = "success";

    switch (cmd) {
      case "help":
        output = `Available CLI Commands:
  • help       : Show command manual
  • about      : Print developer profile & background
  • skills     : List core engineering skills & stack
  • projects   : List flagship delivered projects
  • contact    : Get direct contact & email details
  • status     : Show system status & latency
  • clear      : Clear terminal screen output`;
        break;

      case "about":
        output = `${DEVELOPER_PROFILE.name} - ${DEVELOPER_PROFILE.title}
Experience: ${DEVELOPER_PROFILE.subtitle}
Location  : ${DEVELOPER_PROFILE.location}
Bio       : ${DEVELOPER_PROFILE.bio}`;
        break;

      case "skills":
        output = `Core Tech Stack Matrix:
  Frontend : React.js, Next.js, Vue.js, TypeScript, Tailwind CSS
  Backend  : Node.js, Express.js, NestJS, Java Spring Boot
  Databases: PostgreSQL, MySQL, MongoDB, Neo4j, Redis, pgvector
  AI & LLM : RAG, Embeddings, Vector Search, Prompt Engineering
  DevOps   : Docker, AWS S3`;
        break;

      case "projects":
        output = `Delivered Projects:
  1. ${PROJECTS_DATA[0].name} - ${PROJECTS_DATA[0].subtitle}
  2. ${PROJECTS_DATA[1].name} - ${PROJECTS_DATA[1].subtitle}
  3. ${PROJECTS_DATA[2].name} - ${PROJECTS_DATA[2].subtitle}
  4. ${PROJECTS_DATA[3].name} - ${PROJECTS_DATA[3].subtitle}
  5. ${PROJECTS_DATA[4].name} - ${PROJECTS_DATA[4].subtitle}
  6. ${PROJECTS_DATA[5].name} - ${PROJECTS_DATA[5].subtitle}`;
        break;

      case "contact":
        output = `Direct Contact:
  Email   : ${DEVELOPER_PROFILE.email}
  GitHub  : ${DEVELOPER_PROFILE.github}
  LinkedIn: ${DEVELOPER_PROFILE.linkedin}
  Status  : ${DEVELOPER_PROFILE.status}`;
        break;

      case "status":
        output = `SYSTEM DIAGNOSTICS:
  Status  : ONLINE
  Ping    : 24 ms
  Load    : 18% CPU
  Uptime  : 99.9%`;
        break;

      case "clear":
        setState((prev) => ({
          ...prev,
          inputCommand: "",
          history: [],
        }));
        return;

      default:
        output = `Command not recognized: '${cmd}'. Type 'help' to see list of valid commands.`;
        type = "error";
        break;
    }

    setState((prev) => {
      const newItem: ITerminalHistoryItem = {
        id: `cmd_${prev.history.length + 1}_${cmd.slice(0, 4)}`,
        command: cmdStr,
        output,
        type,
      };
      return {
        ...prev,
        inputCommand: "",
        history: [...prev.history, newItem],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(inputCommand);
  };

  const handleQuickCommand = (cmd: string) => {
    executeCommand(cmd);
  };

  return (
    <div className={`rounded-2xl border border-white/15 bg-[#0A0A0A] overflow-hidden shadow-2xl font-mono text-xs ${className ?? ""}`}>
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-neutral-600 inline-block" />
            <span className="h-3 w-3 rounded-full bg-neutral-600 inline-block" />
            <span className="h-3 w-3 rounded-full bg-neutral-600 inline-block" />
          </div>
          <span className="ml-2 text-white/50 text-[11px] flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5 text-white" /> zsh - trung.nguyen@terminal:~
          </span>
        </div>

        {/* Quick action buttons */}
        <div className="hidden sm:flex items-center gap-2 text-[10px]">
          {["help", "about", "skills", "contact"].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => handleQuickCommand(cmd)}
              className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-neutral-400 hover:text-white hover:border-white/30 transition-all cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal Body */}
      <div className="p-4 sm:p-6 h-72 sm:h-80 overflow-y-auto space-y-4 text-neutral-200">
        {history.map((item) => (
          <div key={item.id} className="space-y-1">
            <div className="flex items-center gap-2 text-white">
              <span className="text-neutral-400">trung.nguyen@dev</span>
              <span className="text-neutral-600">:~$</span>
              <span className="font-bold text-white">{item.command}</span>
            </div>
            <pre className={`whitespace-pre-wrap leading-relaxed ${
              item.type === "error" ? "text-neutral-400" : "text-neutral-300"
            }`}>
              {item.output}
            </pre>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Prompt Input Form */}
      <form onSubmit={handleSubmit} className="border-t border-white/10 bg-[#050505] p-3 flex items-center gap-2">
        <span className="text-white font-bold">&gt;</span>
        <input
          type="text"
          value={inputCommand}
          onChange={handleInputChange}
          placeholder="Type 'help', 'skills', 'contact', etc..."
          className="flex-1 bg-transparent text-white placeholder-neutral-600 outline-none text-xs font-mono"
        />
        <button
          type="submit"
          className="flex items-center gap-1 rounded bg-white px-3 py-1.5 text-[11px] font-bold text-[#050505] hover:bg-neutral-200 transition-all cursor-pointer"
        >
          <span>RUN</span>
          <CornerDownLeft className="h-3 w-3" />
        </button>
      </form>
    </div>
  );
};

export { TerminalConsole };
