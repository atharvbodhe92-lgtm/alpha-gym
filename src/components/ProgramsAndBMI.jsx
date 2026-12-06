import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calculator, Activity, Target, CheckCircle2 } from "lucide-react";
import { PROGRAMS } from "../data/gymData";

export default function ProgramsAndBMI({ onOpenModal }) {
  // Interactive BMI & Macro State
  const [height, setHeight] = useState(174);
  const [weight, setWeight] = useState(70);
  const [age, setAge] = useState(21);
  const [goal, setGoal] = useState("bulk"); // cut | maintain | bulk

  const hMeters = height / 100;
  const bmi = hMeters > 0 ? +(weight / (hMeters * hMeters)).toFixed(1) : 0;

  let bmiLabel = "Athletic / Normal";
  let bmiColor = "text-[#CCFF00]";
  if (bmi < 18.5) {
    bmiLabel = "Underweight — Clean Bulk Recommended";
    bmiColor = "text-sky-400";
  } else if (bmi >= 25 && bmi < 30) {
    bmiLabel = "Overweight — Recomp / Fat Loss Recommended";
    bmiColor = "text-amber-400";
  } else if (bmi >= 30) {
    bmiLabel = "High BMI — Guided HIIT & Deficit Recommended";
    bmiColor = "text-rose-400";
  }

  // Mifflin-St Jeor estimate (moderately active)
  const bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  const tdee = Math.round(bmr * 1.55);
  const targetCalories =
    goal === "cut" ? tdee - 450 : goal === "bulk" ? tdee + 350 : tdee;
  const targetProtein = Math.round(weight * (goal === "cut" ? 2.0 : 1.8));

  return (
    <>
      {/* Programs Section */}
      <section id="programs" className="py-24 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#CCFF00] uppercase">
              Elite Training Zones
            </p>
            <h2 className="font-display text-5xl sm:text-6xl text-white mt-2">
              Engineered For Real Results
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md text-sm sm:text-base">
            Every training zone at ALPHA is built around structured progression — whether you want muscle mass, shredded conditioning, or athletic power.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROGRAMS.map((prog, index) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#111115] hover:border-[#CCFF00]/60 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Top Image Banner */}
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-800/40 to-black">
                <img
                  src={prog.image}
                  alt={prog.title}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-black/35 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                  <span className="px-3 py-1 rounded-full bg-black/75 border border-white/10 text-[11px] font-bold tracking-widest text-[#CCFF00]">
                    {prog.tag}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/75 border border-white/10 text-[11px] text-zinc-300">
                    {prog.duration}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-7 pt-3 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="font-display text-3xl text-white group-hover:text-[#CCFF00] transition-colors">
                    {prog.title}
                  </h3>
                  <p className="text-zinc-400 text-sm mt-2 leading-relaxed">{prog.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {prog.highlights.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">
                    Intensity: <strong className="text-white">{prog.intensity}</strong>
                  </span>
                  <button
                    onClick={() => onOpenModal(`Program Inquiry: ${prog.title}`)}
                    className="text-sm font-bold text-[#CCFF00] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    Try Session <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive BMI & Macro Lab */}
      <section id="calculator" className="py-24 bg-[#0b0b0f] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[#CCFF00] text-xs font-bold uppercase tracking-widest">
              <Calculator className="w-3.5 h-3.5" /> ALPHA Performance Lab
            </div>
            <h2 className="font-display text-5xl sm:text-6xl text-white leading-none">
              Instant BMI & <span className="text-[#CCFF00]">Macro Calculator</span>
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Stop guessing your calories and protein intake. Dial in your stats below to get your instant ALPHA daily nutrition target.
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-300 pt-2">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" /> Science-backed Mifflin-St Jeor formula
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" /> High-protein hypertrophy target in grams
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" /> Free InBody scan when you visit ALPHA
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-[#111116] border border-white/10 p-6 sm:p-8 space-y-7">
            {/* Goal Selector */}
            <div>
              <label className="text-xs uppercase tracking-widest text-zinc-400 font-bold block mb-3">
                Select Your Goal
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "cut", label: "Fat Loss" },
                  { id: "maintain", label: "Recomp" },
                  { id: "bulk", label: "Lean Bulk" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setGoal(item.id)}
                    className={`py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                      goal === item.id
                        ? "bg-[#CCFF00] text-black volt-glow"
                        : "bg-white/5 text-zinc-300 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="grid sm:grid-cols-3 gap-5">
              <div className="p-4 rounded-2xl bg-black/50 border border-white/10">
                <div className="flex justify-between text-xs text-zinc-400 mb-2">
                  <span>Height</span>
                  <strong className="text-white">{height} cm</strong>
                </div>
                <input
                  type="range"
                  min="140"
                  max="210"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-[#CCFF00] cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-2xl bg-black/50 border border-white/10">
                <div className="flex justify-between text-xs text-zinc-400 mb-2">
                  <span>Weight</span>
                  <strong className="text-white">{weight} kg</strong>
                </div>
                <input
                  type="range"
                  min="40"
                  max="140"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-[#CCFF00] cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-2xl bg-black/50 border border-white/10">
                <div className="flex justify-between text-xs text-zinc-400 mb-2">
                  <span>Age</span>
                  <strong className="text-white">{age} yrs</strong>
                </div>
                <input
                  type="range"
                  min="15"
                  max="65"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full accent-[#CCFF00] cursor-pointer"
                />
              </div>
            </div>

            {/* Live Results Output */}
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-black border border-white/10">
                <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-[#CCFF00]" /> Your BMI
                </p>
                <p className="font-display text-4xl text-white mt-1">{bmi}</p>
                <p className={`text-[11px] font-semibold mt-1 ${bmiColor}`}>{bmiLabel}</p>
              </div>

              <div className="p-5 rounded-2xl bg-black border border-white/10">
                <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-[#CCFF00]" /> Daily Calories
                </p>
                <p className="font-display text-4xl text-[#CCFF00] mt-1">
                  {targetCalories.toLocaleString("en-IN")}
                </p>
                <p className="text-[11px] text-zinc-400 mt-1">kcal / day target</p>
              </div>

              <div className="p-5 rounded-2xl bg-black border border-white/10">
                <p className="text-xs text-zinc-400">Daily Protein</p>
                <p className="font-display text-4xl text-white mt-1">{targetProtein}g</p>
                <p className="text-[11px] text-zinc-400 mt-1">Optimal muscle synthesis</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}