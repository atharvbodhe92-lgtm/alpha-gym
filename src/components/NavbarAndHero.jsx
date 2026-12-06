import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Menu, X, ArrowUpRight, Flame, ShieldCheck, Zap } from "lucide-react";
import { GYM_INFO, STATS } from "../data/gymData";

const NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "BMI Lab", href: "#calculator" },
  { label: "Memberships", href: "#plans" },
  { label: "Results", href: "#results" },
  { label: "Timings", href: "#timings" },
];

export default function NavbarAndHero({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Sticky Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#070709]/85 backdrop-blur-xl border-b border-white/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-[#CCFF00] text-black flex items-center justify-center group-hover:scale-105 transition-transform volt-glow">
              <Dumbbell className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-display text-3xl leading-none tracking-wider text-white block">
                {GYM_INFO.name}
              </span>
              <span className="text-[10px] tracking-[0.25em] text-zinc-400 uppercase block -mt-1">
                Performance Club
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-zinc-300 hover:text-[#CCFF00] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => onOpenModal("Free 3-Day Trial Pass")}
              className="px-5 py-2.5 rounded-full bg-[#CCFF00] text-black font-bold text-sm hover:bg-[#d8ff3b] transition-all flex items-center gap-1.5 cursor-pointer volt-glow"
            >
              Free 3-Day Pass
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg border border-white/15 text-white"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="md:hidden bg-[#0d0d11] border-b border-white/10 px-6 py-5 space-y-4"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-base font-semibold text-zinc-200 hover:text-[#CCFF00]"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenModal("Free 3-Day Trial Pass");
                }}
                className="w-full py-3 rounded-xl bg-[#CCFF00] text-black font-bold text-sm"
              >
                Claim Free 3-Day Pass
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden grid-bg">
        {/* Background Glows */}
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] bg-[#CCFF00]/12 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[440px] h-[440px] bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-[#CCFF00]">
              <Flame className="w-3.5 h-3.5" />
              New Season Admissions Open • 2026
            </div>

            <h1 className="font-display text-6xl sm:text-7xl lg:text-[6.2rem] leading-[0.92] text-white uppercase">
              Build Power. <br />
              <span className="text-[#CCFF00]">Become Alpha.</span>
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed">
              No gimmicks. Just raw iron, precision biomechanics, certified Indian transformation coaches, and an environment engineered to push past every limit.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onOpenModal("Free 3-Day Trial Pass")}
                className="px-7 py-4 rounded-full bg-[#CCFF00] text-black font-extrabold text-sm tracking-wide uppercase hover:scale-[1.03] transition-transform flex items-center gap-2 cursor-pointer volt-glow"
              >
                Book Free 3-Day Trial
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </button>
              <a
                href="#plans"
                className="px-7 py-4 rounded-full border border-white/20 text-white font-bold text-sm tracking-wide uppercase hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors"
              >
                Explore Memberships
              </a>
            </div>

            {/* Trust Micro Badges */}
            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-zinc-400">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#CCFF00]" /> Imported Hammer Strength Racks
              </span>
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#CCFF00]" /> Free InBody Composition Scan
              </span>
            </div>
          </motion.div>

          {/* Right Editorial Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-br from-zinc-900 via-[#111116] to-black aspect-[4/5] shadow-2xl">
              <img
                src="/images/gym-hero.png"
                alt="ALPHA Luxury Performance Club"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Top Tag */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-bold tracking-widest uppercase text-[#CCFF00]">
                  ● LIVE FLOOR ACCESS
                </span>
                <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-zinc-200">
                  05:30 AM – 10:30 PM
                </span>
              </div>

              {/* Bottom Overlay Metric */}
              <div className="absolute bottom-5 left-5 right-5 p-5 rounded-2xl bg-black/75 backdrop-blur-xl border border-white/10">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#CCFF00] font-bold">
                  Signature Protocol
                </p>
                <p className="font-display text-3xl text-white mt-1">
                  12-Week Shred & Hypertrophy
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  Strength Training + Indian High-Protein Diet + Weekly Audit
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Neon Marquee + Stats Strip */}
      <div className="border-y border-white/10 bg-[#CCFF00] text-black py-3 overflow-hidden">
        <div className="flex whitespace-nowrap gap-10 font-display text-2xl tracking-widest animate-pulse">
          <span>★ ALPHA PERFORMANCE CLUB</span>
          <span>★ HYPERTROPHY & POWERLIFTING</span>
          <span>★ FAT LOSS & HIIT ARENA</span>
          <span>★ CERTIFIED TRANSFORMATION COACHES</span>
          <span>★ LADIES SPECIAL BATCH</span>
          <span>★ ALPHA PERFORMANCE CLUB</span>
        </div>
      </div>

      <section className="border-b border-white/10 bg-[#0b0b0f]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="text-center md:text-left"
            >
              <p className="font-display text-4xl sm:text-5xl text-[#CCFF00]">{stat.value}</p>
              <p className="text-xs sm:text-sm text-zinc-400 uppercase tracking-wider mt-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}