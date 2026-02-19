import { ArrowRight, Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { testimonials } from "@/data/content";

export function Testimonials() {
  const ref = useScrollAnimation();

  return (
    <section id="customers" className="max-w-7xl mx-auto px-6 py-8">
      <div
        ref={ref}
        className="bg-gradient-to-br from-blue-500/5 via-transparent to-blue-500/5 ring-white/10 ring-1 rounded-[28px] p-8 md:p-12"
      >
        <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-blue-400 mb-3">Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              Trusted by teams who automate at scale
            </h2>
            <p className="text-base text-zinc-400 mt-2 max-w-lg">
              See what engineering leaders say about Loopra.
            </p>
          </div>
          <a
            href="#"
            className="mt-4 lg:mt-0 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition group"
          >
            Read customer stories
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        <div className="scroll-reveal grid lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-6 md:p-8 transition-all duration-300 hover:border-opacity-30 ${
                t.featured
                  ? "bg-gradient-to-b from-blue-900/20 to-zinc-900 border border-blue-500/20 hover:shadow-[0_0_40px_rgba(59,130,246,0.1)]"
                  : "bg-zinc-900/50 border border-white/5"
              }`}
            >
              <Quote
                size={32}
                className={`mb-4 ${t.featured ? "text-blue-500/50 fill-blue-500/50" : "text-zinc-700 fill-zinc-700"}`}
              />

              <p
                className={`leading-relaxed mb-8 ${
                  t.featured
                    ? "text-xl text-white font-medium"
                    : "text-lg text-zinc-300"
                }`}
              >
                {t.quote}
              </p>

              <div className="flex items-center gap-3 mt-auto">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                    t.featured
                      ? "bg-gradient-to-br from-blue-500 to-indigo-500"
                      : "bg-gradient-to-br from-zinc-700 to-zinc-600"
                  }`}
                >
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{t.name}</p>
                  <p className={`text-xs ${t.featured ? "text-blue-200/70" : "text-zinc-500"}`}>
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
