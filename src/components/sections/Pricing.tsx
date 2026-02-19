import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { plans } from "@/data/content";

export function Pricing() {
  const ref = useScrollAnimation();
  const [selectedPlan, setSelectedPlan] = useState("starter");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const activePlan = plans.find((p) => p.id === selectedPlan)!;
  const price = billingCycle === "monthly" ? activePlan.monthlyPrice : activePlan.yearlyPrice;

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 py-8">
      <div
        ref={ref}
        className="bg-gradient-to-br from-blue-500/5 via-transparent to-blue-500/5 ring-white/10 ring-1 rounded-[28px] p-8 md:p-12"
      >
        <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-blue-400 mb-3">Pricing</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              Simple pricing that scales with you
            </h2>
            <p className="text-base text-zinc-400 mt-2 max-w-lg">
              Start free, upgrade when you're ready. No surprises.
            </p>
          </div>
          <a
            href="#"
            className="mt-4 lg:mt-0 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition group"
          >
            Compare plans
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        <div className="scroll-reveal relative bg-zinc-950 border border-white/10 rounded-[32px] shadow-2xl overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-2">
            {/* Left column */}
            <div className="p-8 md:p-10 space-y-8">
              {/* Billing toggle */}
              <div className="space-y-3">
                <div className="inline-flex bg-zinc-900 rounded-full p-1">
                  <button
                    onClick={() => setBillingCycle("monthly")}
                    className={`text-xs px-4 py-2 rounded-full transition-all ${
                      billingCycle === "monthly"
                        ? "bg-zinc-800 text-white shadow ring-1 ring-white/10"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingCycle("yearly")}
                    className={`text-xs px-4 py-2 rounded-full transition-all ${
                      billingCycle === "yearly"
                        ? "bg-zinc-800 text-white shadow ring-1 ring-white/10"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    Yearly
                  </button>
                </div>
                {billingCycle === "yearly" && (
                  <p className="text-xs text-blue-400">Save 20% on yearly</p>
                )}
              </div>

              {/* Plan selector */}
              <div className="space-y-3">
                {plans.map((plan) => {
                  const isActive = plan.id === selectedPlan;
                  return (
                    <button
                      key={plan.id}
                      onClick={() => setSelectedPlan(plan.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-left ${
                        isActive
                          ? "border-blue-500/50 bg-blue-500/10"
                          : "border-white/5 bg-white/[0.02] hover:border-white/10"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-medium text-white">{plan.name}</p>
                        <p className="text-xs text-zinc-500">{plan.subtitle}</p>
                      </div>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isActive
                            ? "bg-blue-500/20 text-blue-400"
                            : "bg-white/5 text-zinc-500"
                        }`}
                      >
                        <ArrowRight size={14} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right column */}
            <div className="p-8 md:p-10 lg:border-l border-white/5 flex flex-col">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-white">{activePlan.name}</h3>
                <div className="flex items-baseline gap-1 mt-3">
                  <span className="text-6xl font-bold text-white tracking-tight">
                    ${price}
                  </span>
                  <span className="text-zinc-500 text-sm">/mo</span>
                </div>
                <p className="text-sm text-zinc-400 mt-2">{activePlan.description}</p>
              </div>

              <div className="flex-1 space-y-3 mb-8">
                {activePlan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-blue-400" />
                    </div>
                    <span className="text-sm text-zinc-300">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className="w-full py-3.5 rounded-xl text-sm font-medium text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                style={{ background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)" }}
              >
                {activePlan.cta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
