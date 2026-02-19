import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { WorkflowPreview } from "@/components/sections/WorkflowPreview";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function Hero() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} className="relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(30,58,138,0.4)_0%,_rgba(9,9,11,0)_60%)] opacity-70 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />

      <div className="relative z-10">
        <Navbar />

        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-16 text-center">
          <h1 className="scroll-reveal text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/60 tracking-tight max-w-2xl mx-auto leading-[1.1]">
            Automate workflows like never before
          </h1>

          <p className="scroll-reveal mt-6 text-lg md:text-xl text-zinc-400 font-light max-w-xl mx-auto leading-relaxed" style={{ animationDelay: "0.15s" }}>
            Less friction. More flow. Loopra turns complex manual processes into intelligent, self-healing automation loops that scale with your code.
          </p>

          <div className="scroll-reveal flex flex-col sm:flex-row items-center justify-center gap-4 mt-10" style={{ animationDelay: "0.3s" }}>
            <a
              href="#"
              className="group flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]"
              style={{ background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)" }}
            >
              Start Building
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href="#"
              className="group relative px-7 py-3 rounded-full text-sm font-medium text-zinc-300 bg-zinc-900/50 border border-zinc-700/50 hover:border-zinc-600 transition-all overflow-hidden"
            >
              <span className="relative z-10 group-hover:-translate-y-full group-hover:opacity-0 transition-all duration-300 block">
                View Documentation
              </span>
              <span className="absolute inset-0 flex items-center justify-center translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 text-white">
                View Documentation
              </span>
            </a>
          </div>

          <WorkflowPreview />
        </div>
      </div>
    </section>
  );
}
