import { ArrowRight, Database, Cpu, BarChart3 } from "lucide-react";
import { useStackingCards } from "@/hooks/useStackingCards";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { howItWorksSteps } from "@/data/content";

const cardIcons = [Database, Cpu, BarChart3];
const cardColors = ["from-sky-500 to-blue-500", "from-violet-500 to-purple-500", "from-emerald-500 to-teal-500"];
const glowColors = ["bg-sky-500/10", "bg-violet-500/10", "bg-emerald-500/10"];

function WireframeMockup({ step }: { step: string }) {
  if (step === "01") {
    return (
      <div className="space-y-3">
        <div className="bg-white/[0.04] border border-white/5 rounded-2xl p-4 space-y-3">
          <div className="h-2 w-20 bg-white/10 rounded-full" />
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-1.5 w-24 bg-white/10 rounded-full" />
                  <div className="h-1.5 w-16 bg-white/5 rounded-full" />
                </div>
                <div className="w-12 h-5 rounded-full bg-emerald-500/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (step === "02") {
    return (
      <div className="space-y-3">
        <div className="bg-white/[0.04] border border-white/5 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-violet-400" />
            <div className="h-1.5 w-16 bg-white/10 rounded-full" />
          </div>
          <div className="bg-white/[0.03] rounded-lg p-3 space-y-2">
            <div className="h-1.5 bg-white/10 rounded-full w-full" />
            <div className="h-1.5 bg-white/10 rounded-full w-4/5" />
            <div className="h-1.5 bg-white/5 rounded-full w-3/5" />
          </div>
          <div className="flex gap-2">
            <div className="h-6 w-20 rounded-full bg-violet-500/10" />
            <div className="h-6 w-16 rounded-full bg-white/5" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      <div className="bg-white/[0.04] border border-white/5 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between mb-2">
          <div className="h-1.5 w-20 bg-white/10 rounded-full" />
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[40, 65, 85].map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="w-full rounded-md bg-emerald-500/10" style={{ height: `${h}px` }} />
              <div className="h-1 w-6 bg-white/5 rounded-full" />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 pt-2 border-t border-white/5">
          <div className="w-4 h-4 rounded-full bg-emerald-500/10" />
          <div className="h-1.5 w-24 bg-white/10 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const stackRef = useStackingCards();
  const scrollRef = useScrollAnimation();

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <div
        ref={scrollRef}
        className="bg-gradient-to-br from-blue-500/5 via-transparent to-blue-500/5 ring-white/10 ring-1 rounded-[28px] p-8 md:p-12"
      >
        <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-blue-400 mb-3">How it works</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              Automate in three simple steps
            </h2>
            <p className="text-base text-zinc-400 mt-2 max-w-lg">
              From connection to production in minutes, not months.
            </p>
          </div>
          <a
            href="#"
            className="mt-4 lg:mt-0 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition group"
          >
            See how it works
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        <div ref={stackRef} className="scroll-reveal flex flex-col gap-[35vh] pb-[20vh] relative">
          {howItWorksSteps.map((step, i) => {
            const Icon = cardIcons[i];
            return (
              <div
                key={step.step}
                className="stack-card sticky rounded-[32px] border border-white/10 bg-[#02050e] overflow-hidden transition-all duration-300"
                style={{ top: `${112 + i * 16}px` }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(59,130,246,0.03)_0%,_transparent_70%)] pointer-events-none" />
                <div className={`absolute top-10 right-10 w-48 h-48 ${glowColors[i]} blur-[80px] rounded-full pointer-events-none`} />

                <div className="absolute top-6 right-6 text-[170px] sm:text-[200px] font-bold text-white/[0.055] leading-none select-none pointer-events-none">
                  {step.step}
                </div>

                <div className="relative z-10 grid lg:grid-cols-2 gap-8 p-8 md:p-12">
                  <div className="flex flex-col items-start gap-6">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${cardColors[i]} p-[1px]`}>
                      <div className="w-full h-full rounded-full bg-[#02050e] flex items-center justify-center">
                        <Icon size={24} className="text-zinc-300" />
                      </div>
                    </div>
                    <WireframeMockup step={step.step} />
                  </div>

                  <div className="flex flex-col justify-center">
                    <h3 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4">
                      {step.title}
                    </h3>
                    <p className="text-base text-zinc-400 leading-relaxed mb-6">
                      {step.description}
                    </p>
                    {step.tags && (
                      <div className="flex flex-wrap gap-2">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1 rounded-full bg-white/5 text-zinc-400 border border-white/5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    {step.example && (
                      <div className="bg-white/[0.03] border border-white/5 rounded-xl p-4 mt-2">
                        <p className="text-sm text-zinc-300 italic">{step.example}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
