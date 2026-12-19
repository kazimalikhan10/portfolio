import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Pause, Play, RotateCcw, Zap } from "lucide-react";
import {
  PageTransition,
  Reveal,
} from "../components/MotionPrimitives";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../utils/motion";
import { SKILL_CATEGORIES, SKILLS } from "../data/portfolio";

export default function Skills() {
  const [category, setCategory] = useState("All");
  const [selectedName, setSelectedName] = useState("React.js");

  // Interactive Focus Sprint Timer widget (echoing the yellow screen in reference!)
  const [preset, setPreset] = useState(25);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const changePreset = (mins) => {
    setRunning(false);
    setPreset(mins);
    setSeconds(mins * 60);
  };

  const visibleSkills =
    category === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.category === category);

  const selectedSkill =
    SKILLS.find((s) => s.name === selectedName) || SKILLS[0];

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const pct = 1 - seconds / (preset * 60);

  return (
    <PageTransition>
      <section className="pt-32 sm:pt-36 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 bg-tangerine text-paper px-4 py-1.5 rounded-full text-xs font-extrabold mb-4">
              <Zap size={13} />
              Skills &amp; Toolbox
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-ink leading-[1.03]">
              Pick a skill to see where I use it.
            </h1>
            <p className="text-base sm:text-lg text-ink-soft max-w-2xl mt-4 font-medium">
              From React UI systems and Framer Motion to C++ problem-solving and
              core computer science fundamentals.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {SKILL_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative px-5 py-2.5 rounded-full text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? "text-paper"
                      : "bg-paper border border-line text-ink-soft hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillCatPill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Main Interactive Area: Tile Grid + Detail Sidebar + Focus Timer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start min-w-0">
            {/* Selectable Tile Grid (inspired by white card screen!) */}
            <div className="lg:col-span-8 bg-paper border border-line rounded-[36px] p-5 sm:p-7 shadow-card-soft">
              <motion.div
                layout
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5"
              >
                <AnimatePresence mode="popLayout">
                  {visibleSkills.map((skill) => {
                    const isSelected = selectedName === skill.name;
                    return (
                      <motion.button
                        key={skill.name}
                        layout
                        type="button"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        transition={SPRING_BOUNCY}
                        onClick={() => setSelectedName(skill.name)}
                        className={`relative rounded-[24px] p-4 text-left border-2 transition-colors cursor-pointer ${
                          isSelected
                            ? "border-cobalt bg-[#EEF4FF]"
                            : "border-transparent bg-cream hover:border-line"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="activeSkillCheck"
                            transition={SPRING_SNAPPY}
                            className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-cobalt text-paper flex items-center justify-center"
                          >
                            <Check size={12} strokeWidth={3} />
                          </motion.span>
                        )}
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center font-display font-extrabold text-sm mb-3 shadow-sm"
                          style={{
                            backgroundColor: skill.color,
                            color: skill.text,
                          }}
                        >
                          {skill.short}
                        </div>
                        <p className="font-display font-extrabold text-[15px] text-ink leading-tight">
                          {skill.name}
                        </p>
                        <p className="text-[11px] font-semibold text-ink-muted mt-0.5">
                          {skill.category}
                        </p>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Right Sticky Column: Selected Skill Detail + Interactive Timer */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              {/* Selected Skill Detail Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSkill.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="bg-paper border border-line rounded-[34px] p-6 sm:p-7 shadow-card-soft"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-extrabold text-xl shrink-0"
                      style={{
                        backgroundColor: selectedSkill.color,
                        color: selectedSkill.text,
                      }}
                    >
                      {selectedSkill.short}
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
                        {selectedSkill.category}
                      </p>
                      <h2 className="text-2xl font-extrabold text-ink leading-tight">
                        {selectedSkill.name}
                      </h2>
                    </div>
                  </div>
                  <p className="text-[15px] text-ink-soft leading-relaxed">
                    {selectedSkill.note}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-line">
                    {selectedSkill.usedIn.map((u) => (
                      <span
                        key={u}
                        className="text-xs font-bold bg-cream text-ink px-3 py-1.5 rounded-full"
                      >
                        {u}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Playful Marigold Coding Focus Timer */}
              <Reveal delay={0.1}>
                <div className="bg-marigold text-ink rounded-[34px] p-6 sm:p-7 shadow-tactile">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-ink/10 px-3 py-1 rounded-full text-xs font-extrabold">
                      {running ? "Sprint live" : "Study Timer"}
                    </span>
                    <div className="flex items-center gap-1">
                      {[15, 25, 45].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => changePreset(p)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold cursor-pointer transition-colors ${
                            preset === p
                              ? "bg-ink text-paper"
                              : "bg-ink/10 text-ink hover:bg-ink/20"
                          }`}
                        >
                          {p}m
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="font-mono text-5xl font-extrabold tracking-tight text-center tabular-nums my-4">
                    {mm}:{ss}
                  </p>

                  <div className="w-full h-2 rounded-full bg-ink/15 overflow-hidden mb-5">
                    <motion.div
                      className="h-full rounded-full bg-ink"
                      animate={{ width: `${Math.max(4, pct * 100)}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setRunning((r) => !r)}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-paper text-ink py-3 rounded-full font-bold text-sm hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                    >
                      {running ? <Pause size={15} /> : <Play size={15} />}
                      {running ? "Pause" : "Start Sprint"}
                    </button>
                    <button
                      type="button"
                      onClick={() => changePreset(preset)}
                      aria-label="Reset timer"
                      className="w-11 h-11 rounded-full bg-ink/12 hover:bg-ink hover:text-paper flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <RotateCcw size={16} />
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
