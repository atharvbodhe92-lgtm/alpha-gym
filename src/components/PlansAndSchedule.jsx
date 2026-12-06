import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Clock, Trophy, ArrowUpRight, Sparkles } from "lucide-react";
import { PLANS, BATCHES, TRANSFORMATIONS } from "../data/gymData";

export default function PlansAndSchedule({ onOpenModal }) {
  const [billing, setBilling] = useState("quarterly"); // monthly | quarterly | yearly

  const formatINR = (num) => `₹${num.toLocaleString("en-IN")}`;
  const cycleLabel =
    billing === "monthly" ? "/ month" : billing === "quarterly" ? "/ 3 months" : "/ year";

  return (
    <>
      {/* Memberships */}
      <section id="plans" className="py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-xs font-bold tracking-[0.25em] text-[#CCFF00] uppercase">
            Transparent Membership Plans
          </p>
          <h2 className="font-display text-5xl sm:text-6xl text-white">
            Invest In Your Strongest Self
          </h2>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1.5 rounded-full bg-[#111116] border border-white/10 mt-4">
            {[
              { id: "monthly", label: "Monthly" },
              { id: "quarterly", label: "Quarterly (Save 15%)" },
              { id: "yearly", label: "Annual (Best Value)" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setBilling(tab.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  billing === tab.id
                    ? "bg-[#CCFF00] text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-7 mt-14">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between border transition-all ${
                plan.featured
                  ? "bg-gradient-to-b from-[#171b0d] via-[#111115] to-[#0b0b0f] border-[#CCFF00] volt-glow scale-[1.01]"
                  : "bg-[#111115] border-white/10 hover:border-white/25"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-3xl text-white">{plan.name}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                      plan.featured
                        ? "bg-[#CCFF00] text-black"
                        : "bg-white/5 text-zinc-300 border border-white/10"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <p className="text-zinc-400 text-sm mt-3">{plan.desc}</p>

                <div className="mt-6 pb-6 border-b border-white/10 flex items-baseline gap-2">
                  <span className="font-display text-5xl text-white">
                    {formatINR(plan[billing])}
                  </span>
                  <span className="text-sm text-zinc-400">{cycleLabel}</span>
                </div>

                <ul className="space-y-3.5 mt-6">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-zinc-300">
                      <span className="w-5 h-5 rounded-full bg-[#CCFF00]/15 text-[#CCFF00] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenModal(`${plan.name} (${billing.toUpperCase()})`)}
                className={`mt-8 w-full py-3.5 rounded-xl font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  plan.featured
                    ? "bg-[#CCFF00] text-black hover:bg-[#d8ff3b]"
                    : "bg-white/10 text-white hover:bg-[#CCFF00] hover:text-black"
                }`}
              >
                Join {plan.name} <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Transformations */}
      <section id="results" className="py-24 bg-[#0b0b0f] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-[#CCFF00] uppercase flex items-center gap-2">
                <Trophy className="w-4 h-4" /> Proven Transformations
              </p>
              <h2 className="font-display text-5xl sm:text-6xl text-white mt-2">
                Real Sweat. Real Numbers.
              </h2>
            </div>
            <p className="text-zinc-400 text-sm max-w-sm">
              Every member gets structured workout tracking and sustainable Indian diet guidance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TRANSFORMATIONS.map((t) => (
              <div
                key={t.name}
                className="p-7 rounded-3xl bg-[#111116] border border-white/10 hover:border-[#CCFF00]/40 transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CCFF00]/10 text-[#CCFF00] text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5" /> {t.duration}
                  </div>
                  <p className="font-display text-3xl text-white leading-tight">{t.result}</p>
                  <p className="text-sm text-zinc-400 leading-relaxed">"{t.quote}"</p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="font-bold text-white text-sm">
                    {t.name} <span className="text-zinc-500 font-normal">• {t.age}</span>
                  </p>
                  <p className="text-xs text-[#CCFF00] mt-0.5">{t.program}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Batch Timings */}
      <section id="timings" className="py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#121218] to-[#0a0a0d] border border-white/10 p-8 sm:p-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-[#CCFF00] uppercase flex items-center gap-2">
                <Clock className="w-4 h-4" /> Daily Club Hours
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-white mt-1">
                Flexible Training Batches
              </h2>
            </div>
            <span className="text-xs px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 self-start md:self-auto">
              Monday – Saturday • Sunday Morning Open
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BATCHES.map((b) => (
              <div
                key={b.slot}
                className="p-5 rounded-2xl bg-black/60 border border-white/10 hover:border-[#CCFF00]/50 transition-colors"
              >
                <p className="text-xs uppercase tracking-wider text-[#CCFF00] font-bold">
                  {b.slot}
                </p>
                <p className="font-display text-2xl text-white mt-2">{b.time}</p>
                <p className="text-xs text-zinc-400 mt-1.5">{b.vibe}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}