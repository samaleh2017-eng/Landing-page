import { ArrowRight, Terminal, Server, Webhook, MessageSquare, Database, GitMerge, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

function LeftRail() {
  const icons = [
    { Icon: Terminal, color: "from-blue-500 to-cyan-400" },
    { Icon: Server, color: "from-violet-500 to-purple-400" },
    { Icon: Webhook, color: "from-emerald-500 to-teal-400" },
  ];

  return (
    <div className="hidden lg:flex flex-col items-center justify-center gap-8 w-[260px] relative">
      {icons.map(({ Icon, color }, i) => (
        <div key={i} className="relative z-10">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} p-[1px]`}>
            <div className="w-full h-full rounded-2xl bg-[#07070A] flex items-center justify-center">
              <Icon size={22} className="text-zinc-300" />
            </div>
          </div>
        </div>
      ))}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 260 300" fill="none">
        {[0, 1, 2].map((i) => {
          const y = 60 + i * 90;
          return (
            <g key={i}>
              <path
                d={`M 80 ${y} C 150 ${y}, 200 150, 260 150`}
                stroke="rgba(56,189,248,0.08)"
                strokeWidth="1"
                fill="none"
              />
              <path
                d={`M 80 ${y} C 150 ${y}, 200 150, 260 150`}
                stroke="url(#beamGradLeft)"
                strokeWidth="2"
                fill="none"
                className="animate-beam-path"
                style={{ animationDelay: `${[0.5, 0, 1][i]}s` }}
              />
            </g>
          );
        })}
        <defs>
          <linearGradient id="beamGradLeft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function RightRail() {
  const icons = [
    { Icon: MessageSquare, color: "from-rose-500 to-pink-400" },
    { Icon: Database, color: "from-amber-500 to-yellow-400" },
    { Icon: GitMerge, color: "from-sky-500 to-blue-400" },
  ];

  return (
    <div className="hidden lg:flex flex-col items-center justify-center gap-8 w-[260px] relative">
      {icons.map(({ Icon, color }, i) => (
        <div key={i} className="relative z-10">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} p-[1px]`}>
            <div className="w-full h-full rounded-2xl bg-[#07070A] flex items-center justify-center">
              <Icon size={22} className="text-zinc-300" />
            </div>
          </div>
        </div>
      ))}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 260 300" fill="none">
        {[0, 1, 2].map((i) => {
          const y = 60 + i * 90;
          return (
            <g key={i}>
              <path
                d={`M 0 150 C 60 150, 110 ${y}, 180 ${y}`}
                stroke="rgba(56,189,248,0.08)"
                strokeWidth="1"
                fill="none"
              />
              <path
                d={`M 0 150 C 60 150, 110 ${y}, 180 ${y}`}
                stroke="url(#beamGradRight)"
                strokeWidth="2"
                fill="none"
                className="animate-beam-path"
                style={{ animationDelay: `${[0.3, 0.8, 1.3][i]}s` }}
              />
            </g>
          );
        })}
        <defs>
          <linearGradient id="beamGradRight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function CenterCard() {
  return (
    <div className="relative flex-1 max-w-[700px] min-h-[440px] rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 overflow-hidden">
      {/* Connector dots */}
      <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.6)]" />
      <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]" />

      {/* AI Prompt pill */}
      <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 mb-6 border border-white/5">
        <Sparkles size={14} className="text-sky-400" />
        <span className="text-xs text-zinc-300 truncate">
          Detect anomalies in API latency and auto-scale pods
        </span>
        <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse ml-auto shrink-0" />
      </div>

      {/* 3-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Col 1: Latency Spike */}
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-xs font-medium text-white">Latency Spike</span>
          </div>
          <div className="space-y-1.5">
            <p className="text-[10px] text-zinc-500">API Gateway</p>
            <p className="text-[10px] text-zinc-600">us-east-1</p>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className="w-[85%] h-full bg-red-500/80 rounded-full" />
            </div>
            <p className="text-[10px] text-zinc-500">85%</p>
          </div>
        </div>

        {/* Col 2: Auto-Scaler + Log Analysis */}
        <div className="space-y-3">
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-white">Auto-Scaler</span>
            </div>
            <span className="inline-block text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full">
              +2 Instances
            </span>
            <div className="flex gap-1 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "0s" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "0.15s" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "0.3s" }} />
            </div>
          </div>
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-xs font-medium text-white">Log Analysis</span>
            </div>
            <p className="text-[10px] font-mono text-red-400/70 break-all">ERROR_CONNECTION_REFUSED</p>
          </div>
        </div>

        {/* Col 3: Incident Report + Slack Notify */}
        <div className="space-y-3">
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              <span className="text-xs font-medium text-white">Incident Report</span>
            </div>
            <span className="text-[10px] text-zinc-500">AI generated</span>
            <p className="text-[10px] text-zinc-400">Ticket #8924</p>
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-zinc-700 ring-1 ring-[#07070A]" />
              <div className="w-4 h-4 rounded-full bg-zinc-600 ring-1 ring-[#07070A]" />
            </div>
          </div>
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              <span className="text-xs font-medium text-white">Slack Notify</span>
            </div>
            <p className="text-[10px] text-zinc-500">#ops-alerts</p>
            <p className="text-[10px] text-emerald-400">Sent 2s ago</p>
          </div>
        </div>
      </div>

      {/* Processing orb */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-t from-blue-500/20 to-cyan-400/10 blur-[40px] pointer-events-none" />
    </div>
  );
}

export function FeaturesEngine() {
  const ref = useScrollAnimation();

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <div
        ref={ref}
        className="bg-gradient-to-br from-blue-500/5 via-transparent to-blue-500/5 ring-white/10 ring-1 rounded-[28px] p-8 md:p-12 overflow-hidden"
      >
        {/* Header */}
        <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-blue-400 mb-3">Features</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              Everything you need to build
            </h2>
            <p className="text-base text-zinc-400 mt-2 max-w-lg">
              Powerful primitives designed for scale. Build, connect, and automate with confidence.
            </p>
          </div>
          <a
            href="#"
            className="mt-4 lg:mt-0 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition group"
          >
            Explore Documentation
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Engine visual */}
        <div className="scroll-reveal flex items-center justify-center gap-4">
          <LeftRail />
          <CenterCard />
          <RightRail />
        </div>
      </div>
    </section>
  );
}
