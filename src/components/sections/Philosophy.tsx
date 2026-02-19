import { useKaraokeText } from "@/hooks/useKaraokeText";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { stats } from "@/data/content";

const karaokeWords =
  "We build the nervous system for modern businesses. AI-native automation that connects every tool, every team, every decision — in one intelligent layer.".split(
    " "
  );

export function Philosophy() {
  const karaokeRef = useKaraokeText();
  const scrollRef = useScrollAnimation();

  return (
    <section id="features" className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <div
        ref={scrollRef}
        className="relative bg-zinc-950 rounded-3xl border border-white/5 p-8 md:p-16 overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="scroll-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-12">
            <span className="text-xs text-blue-400 font-medium">The Philosophy</span>
          </div>

          <div ref={karaokeRef} className="scroll-reveal mb-16">
            <p className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight">
              {karaokeWords.map((word, i) => (
                <span
                  key={i}
                  className="k-word opacity-20 blur-[1px] text-zinc-500 inline-block mr-[0.3em]"
                >
                  {word}
                </span>
              ))}
            </p>
          </div>

          <div className="scroll-reveal grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-zinc-900/60 border border-white/5 rounded-2xl p-5 text-center"
              >
                <p className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs text-zinc-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
