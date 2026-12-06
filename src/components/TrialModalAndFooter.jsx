import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Mail, MapPin, Dumbbell, CheckCircle2, ArrowUpRight, Send } from "lucide-react";
import { GYM_INFO } from "../data/gymData";

export function TrialModal({ isOpen, selectedPlan, onClose }) {
  const [name, setName] = useState("");
  const [batch, setBatch] = useState("Morning (05:30 AM – 11:00 AM)");
  const [goal, setGoal] = useState("Muscle Gain & Strength");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    onClose();
  };

  const mailtoLink = `mailto:${GYM_INFO.email}?subject=${encodeURIComponent(
    `ALPHA Gym Inquiry: ${selectedPlan}`
  )}&body=${encodeURIComponent(
    `Hello ALPHA Team,\n\nName: ${name}\nSelected Plan/Pass: ${selectedPlan}\nPreferred Batch: ${batch}\nFitness Goal: ${goal}\n\nPlease confirm my trial slot.`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            className="relative w-full max-w-md rounded-3xl bg-[#111116] border border-white/15 p-7 shadow-2xl z-10"
          >
            <button
              onClick={resetAndClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#CCFF00]">
                    ALPHA VIP Access
                  </span>
                  <h3 className="font-display text-4xl text-white mt-1">Claim Your Pass</h3>
                  <p className="text-xs text-zinc-400 mt-1">Selected: {selectedPlan}</p>
                </div>

                <div>
                  <label className="text-xs text-zinc-400 block mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white text-sm focus:outline-none focus:border-[#CCFF00]"
                  />
                </div>

                <div>
                  <label className="text-xs text-zinc-400 block mb-1.5">Primary Goal</label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white text-sm focus:outline-none focus:border-[#CCFF00]"
                  >
                    <option>Muscle Gain & Strength</option>
                    <option>Fat Loss & HIIT Conditioning</option>
                    <option>General Fitness & Stamina</option>
                    <option>1-on-1 Personal Transformation</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-zinc-400 block mb-1.5">Preferred Batch</label>
                  <select
                    value={batch}
                    onChange={(e) => setBatch(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white text-sm focus:outline-none focus:border-[#CCFF00]"
                  >
                    <option>Morning (05:30 AM – 11:00 AM)</option>
                    <option>Ladies Special (11:00 AM – 01:30 PM)</option>
                    <option>Evening Prime (04:30 PM – 10:30 PM)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#CCFF00] text-black font-extrabold text-sm uppercase tracking-wider hover:bg-[#d8ff3b] transition-colors cursor-pointer volt-glow"
                >
                  Generate Pass Now
                </button>
              </form>
            ) : (
              <div className="text-center py-4 space-y-5">
                <div className="w-14 h-14 rounded-full bg-[#CCFF00]/15 text-[#CCFF00] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-display text-4xl text-white">Pass Reserved!</h3>
                  <p className="text-sm text-zinc-400 mt-1">
                    Welcome to ALPHA, <strong className="text-white">{name}</strong>. Your{" "}
                    <span className="text-[#CCFF00]">{selectedPlan}</span> request is ready.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black border border-white/10 text-left text-xs space-y-1.5 text-zinc-300">
                  <p><strong>Pass ID:</strong> ALPHA-2026-{Math.floor(1000 + Math.random() * 9000)}</p>
                  <p><strong>Batch:</strong> {batch}</p>
                  <p><strong>Goal:</strong> {goal}</p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={mailtoLink}
                    className="w-full py-3 rounded-xl bg-[#CCFF00] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" /> Confirm via Email
                  </a>
                  <button
                    onClick={resetAndClose}
                    className="w-full py-2.5 rounded-xl bg-white/5 text-zinc-300 text-xs font-semibold hover:bg-white/10 cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Footer({ onOpenModal }) {
  return (
    <footer className="border-t border-white/10 bg-[#050507] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Big CTA Banner */}
        <div className="rounded-3xl bg-[#CCFF00] text-black p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em]">
              Zero Excuses • Start Today
            </p>
            <h2 className="font-display text-5xl sm:text-6xl leading-none mt-2">
              Step Onto The ALPHA Floor
            </h2>
          </div>
          <button
            onClick={() => onOpenModal("Free 3-Day Trial Pass")}
            className="px-7 py-4 rounded-full bg-black text-[#CCFF00] font-extrabold text-sm uppercase tracking-wider flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer shrink-0"
          >
            Claim Free Trial <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Columns */}
        <div className="grid md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#CCFF00] text-black flex items-center justify-center">
                <Dumbbell className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-display text-3xl text-white">{GYM_INFO.name}</span>
            </div>
            <p className="text-sm text-zinc-400 max-w-xs leading-relaxed">
              Luxury strength, hypertrophy, and athletic conditioning arena designed for relentless progress.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#CCFF00]">
              Contact Desk
            </h4>
            <p className="flex items-center gap-2.5 text-sm text-zinc-300">
              <Phone className="w-4 h-4 text-[#CCFF00]" /> {GYM_INFO.phone}
            </p>
            <a
              href={`mailto:${GYM_INFO.email}`}
              className="flex items-center gap-2.5 text-sm text-zinc-300 hover:text-[#CCFF00] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#CCFF00]" /> {GYM_INFO.email}
            </a>
            <p className="flex items-center gap-2.5 text-sm text-zinc-400">
              <MapPin className="w-4 h-4 text-[#CCFF00]" /> {GYM_INFO.location}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#CCFF00]">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-zinc-400">
              <a href="#programs" className="hover:text-white">Programs</a>
              <a href="#calculator" className="hover:text-white">BMI & Macro Lab</a>
              <a href="#plans" className="hover:text-white">Memberships</a>
              <a href="#results" className="hover:text-white">Transformations</a>
              <a href="#timings" className="hover:text-white">Batch Timings</a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Student Web Solutions Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {GYM_INFO.name} Performance Club. All rights reserved.</p>
          <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 font-semibold">
            ⚡ <span className="text-[#CCFF00]">{GYM_INFO.credit}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}