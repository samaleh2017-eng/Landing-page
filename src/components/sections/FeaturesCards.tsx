import {
  ArrowRight,
  Globe,
  GitBranch,
  Server,
  Rss,
  FileJson,
  Database,
  Zap,
  Shield,
  Cpu,
  Cloud,
  Lock,
  Boxes,
  BarChart3,
  Code2,
  Webhook,
  Settings,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

function OrbitCard() {
  return (
    <div className="bg-zinc-950/50 border border-white/10 rounded-2xl p-6 h-[380px] flex flex-col overflow-hidden">
      <div className="flex-1 relative flex items-center justify-center">
        {/* Orbit rings */}
        {[120, 90, 60].map((size, i) => (
          <div
            key={i}
            className="absolute border border-dashed border-white/[0.06] rounded-full"
            style={{
              width: `${size * 2}px`,
              height: `${size * 2}px`,
              animation: `orbit-spin ${12 + i * 6}s linear infinite${i === 1 ? " reverse" : ""}`,
            }}
          >
            <div
              className="absolute w-2.5 h-2.5 rounded-full"
              style={{
                top: "0",
                left: "50%",
                transform: "translate(-50%, -50%)",
                backgroundColor: ["#10b981", "#3b82f6", "#f59e0b"][i],
                boxShadow: `0 0 8px ${["rgba(16,185,129,0.5)", "rgba(59,130,246,0.5)", "rgba(245,158,11,0.5)"][i]}`,
              }}
            />
            {i === 0 && (
              <div
                className="absolute w-2 h-2 rounded-full bg-rose-500"
                style={{ bottom: "0", left: "50%", transform: "translate(-50%, 50%)", boxShadow: "0 0 8px rgba(244,63,94,0.5)" }}
              />
            )}
          </div>
        ))}
        {/* Center icon */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center z-10">
          <svg width="20" height="20" viewBox="0 0 14 14" fill="none">
            <path d="M7 1L12 4.5V9.5L7 13L2 9.5V4.5L7 1Z" fill="white" fillOpacity="0.9" />
          </svg>
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-semibold text-white tracking-tight">Design Workflows Visually</h3>
        <p className="text-sm text-zinc-400 mt-1">Drag, drop, and connect nodes to build complex automation pipelines.</p>
      </div>
    </div>
  );
}

function IntegrationsCard() {
  const icons = [
    Globe, GitBranch, Server, Rss,
    FileJson, Database, Zap, Shield,
    Cpu, Cloud, Lock, Boxes,
    BarChart3, Code2, Webhook, Settings,
  ];

  return (
    <div className="bg-zinc-950/50 border border-white/10 rounded-2xl p-6 h-[380px] flex flex-col overflow-hidden">
      <div className="flex-1 relative flex items-center justify-center">
        <div className="grid grid-cols-4 gap-2.5 relative">
          {icons.map((Icon, i) => (
            <div
              key={i}
              className="w-11 h-11 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center"
            >
              <Icon size={16} className="text-zinc-500" />
            </div>
          ))}
          {/* Floating Zap overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 backdrop-blur-sm flex items-center justify-center border border-blue-500/30 animate-pulse">
              <Zap size={18} className="text-blue-400" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-semibold text-white tracking-tight">Connect Your Stack</h3>
        <p className="text-sm text-zinc-400 mt-1">200+ native integrations. Connect any API in minutes.</p>
      </div>
    </div>
  );
}

function MonitorCard() {
  return (
    <div className="bg-zinc-950/50 border border-white/10 rounded-2xl p-6 h-[380px] flex flex-col overflow-hidden">
      <div className="flex-1 relative flex items-center justify-center">
        {/* Center logo with pulse */}
        <div className="animate-pulse-logo w-16 h-16 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center">
          <svg width="26" height="26" viewBox="0 0 14 14" fill="none">
            <path d="M7 1L12 4.5V9.5L7 13L2 9.5V4.5L7 1Z" fill="white" fillOpacity="0.9" />
          </svg>
        </div>
        {/* Satellite dots */}
        {[
          { top: "20%", left: "25%", bg: "bg-emerald-400", size: "w-2 h-2" },
          { top: "15%", right: "30%", bg: "bg-blue-400", size: "w-1.5 h-1.5" },
          { bottom: "25%", left: "20%", bg: "bg-amber-400", size: "w-1.5 h-1.5" },
          { bottom: "20%", right: "25%", bg: "bg-rose-400", size: "w-2 h-2" },
        ].map((pos, i) => (
          <div
            key={i}
            className={`absolute ${pos.bg} ${pos.size} rounded-full animate-pulse`}
            style={{
              top: pos.top,
              left: pos.left,
              right: pos.right,
              bottom: pos.bottom,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-semibold text-white tracking-tight">Deploy & Monitor</h3>
        <p className="text-sm text-zinc-400 mt-1">Real-time observability with detailed logs, alerts, and performance metrics.</p>
      </div>
    </div>
  );
}

export function FeaturesCards() {
  const ref = useScrollAnimation();

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <div
        ref={ref}
        className="bg-gradient-to-br from-blue-500/5 via-transparent to-blue-500/5 ring-white/10 ring-1 rounded-[28px] p-8 md:p-12"
      >
        <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-blue-400 mb-3">How it works</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              Built for speed, designed for clarity
            </h2>
            <p className="text-base text-zinc-400 mt-2 max-w-lg">
              Three core pillars that power every Loopra workflow.
            </p>
          </div>
          <a
            href="#"
            className="mt-4 lg:mt-0 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition group"
          >
            Explore Features
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        <div className="scroll-reveal grid md:grid-cols-3 gap-5">
          <OrbitCard />
          <IntegrationsCard />
          <MonitorCard />
        </div>
      </div>
    </section>
  );
}
