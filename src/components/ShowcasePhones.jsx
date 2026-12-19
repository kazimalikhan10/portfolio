import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Check,
  Code2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Trophy,
  Zap,
} from "lucide-react";
import {
  ConcentricRings,
  RosetteBadge,
} from "./MotionPrimitives";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../utils/motion";

const MINI_SKILLS = [
  {
    id: "react",
    label: "React.js",
    sub: "UI & Hooks",
    color: "#0055FF",
    bg: "#EAF1FF",
    tag: "LearnSaathi",
    icon: Zap,
  },
  {
    id: "cpp",
    label: "C++",
    sub: "250+ DSA",
    color: "#FF7300",
    bg: "#FFF1E5",
    tag: "LeetCode",
    icon: Terminal,
  },
  {
    id: "tailwind",
    label: "Tailwind",
    sub: "Fast Styling",
    color: "#00AE38",
    bg: "#E6F8EC",
    tag: "CivicFix",
    icon: Sparkles,
  },
  {
    id: "next",
    label: "Next.js",
    sub: "Exploring",
    color: "#7C3AED",
    bg: "#F3ECFF",
    tag: "Full-Stack",
    icon: Code2,
  },
];

function MiniDeviceFrame({ children, className = "", style }) {
  return (
    <div
      className={`relative rounded-[34px] border-[5px] border-ink overflow-hidden shadow-phone flex flex-col w-[240px] sm:w-[230px] lg:w-full h-[460px] sm:h-[470px] shrink-0 select-none ${className}`}
      style={style}
    >
      {/* Dynamic Island Pill */}
      <div
        aria-hidden="true"
        className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-ink z-30"
      />
      {children}
    </div>
  );
}

function FocusMascot({ running }) {
  return (
    <motion.svg
      viewBox="0 0 120 100"
      className="w-28 h-24 mx-auto"
      animate={
        running
          ? { y: [0, -8, 0], rotate: [-2, 2, -2] }
          : { y: [0, -4, 0] }
      }
      transition={{
        duration: running ? 0.9 : 2.8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      aria-hidden="true"
    >
      {/* Cute flat orange coding-pup / companion echoing the joyful flat-vector style */}
      <ellipse cx="60" cy="88" rx="32" ry="7" fill="rgba(18,20,23,0.14)" />
      {/* Tail */}
      <motion.path
        d="M28 60 Q14 48 18 38"
        fill="none"
        stroke="#8C4A1D"
        strokeWidth="7"
        strokeLinecap="round"
        style={{ transformOrigin: "28px 60px" }}
        animate={{ rotate: running ? [-18, 22, -18] : [-8, 10, -8] }}
        transition={{ duration: running ? 0.45 : 1.6, repeat: Infinity }}
      />
      {/* Legs */}
      <rect x="38" y="68" width="9" height="17" rx="4.5" fill="#7A3E16" />
      <rect x="52" y="70" width="9" height="16" rx="4.5" fill="#8C4A1D" />
      <rect x="68" y="68" width="9" height="17" rx="4.5" fill="#7A3E16" />
      <rect x="79" y="70" width="9" height="16" rx="4.5" fill="#8C4A1D" />
      {/* Body */}
      <rect x="28" y="48" width="60" height="27" rx="13.5" fill="#A05623" />
      {/* Head */}
      <circle cx="84" cy="40" r="19" fill="#A05623" />
      {/* Snout */}
      <ellipse cx="101" cy="42" rx="9" ry="7" fill="#A05623" />
      <circle cx="107" cy="39" r="3.2" fill="#121417" />
      {/* Ear */}
      <ellipse
        cx="78"
        cy="47"
        rx="8"
        ry="14"
        transform="rotate(14 78 47)"
        fill="#703610"
      />
      {/* Eye */}
      <circle cx="89" cy="36" r="2.8" fill="#121417" />
      <circle cx="90" cy="35" r="1" fill="#FFFFFF" />
      {/* Collar */}
      <rect x="68" y="49" width="22" height="6" rx="3" fill="#0055FF" />
      <circle cx="84" cy="57" r="3.5" fill="#FFFFFF" />
    </motion.svg>
  );
}

function HeroBotIcon() {
  return (
    <motion.svg
      viewBox="0 0 110 100"
      className="w-24 h-22 mx-auto"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {/* Cute flat orange mascot wearing tiny headphones / coder vibe */}
      <rect x="33" y="70" width="9" height="18" rx="4.5" fill="#FF7300" />
      <rect x="52" y="70" width="9" height="18" rx="4.5" fill="#E05E00" />
      <rect x="26" y="48" width="44" height="26" rx="11" fill="#FF8C24" />
      {/* Tail */}
      <path
        d="M28 54 L18 42"
        stroke="#FF8C24"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* Head */}
      <rect x="54" y="24" width="36" height="32" rx="12" fill="#FF8C24" />
      {/* Headphones */}
      <path
        d="M55 34 C55 18 89 18 89 34"
        fill="none"
        stroke="#121417"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <rect x="50" y="31" width="9" height="14" rx="4" fill="#121417" />
      <rect x="85" y="31" width="9" height="14" rx="4" fill="#121417" />
      {/* Eyes */}
      <circle cx="67" cy="39" r="2.6" fill="#121417" />
      <circle cx="79" cy="39" r="2.6" fill="#121417" />
      {/* Smile */}
      <path
        d="M68 46 Q73 50 78 46"
        fill="none"
        stroke="#121417"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Tiny orange tag */}
      <rect x="61" y="54" width="22" height="5" rx="2.5" fill="#0055FF" />
    </motion.svg>
  );
}

export default function ShowcasePhones() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yUp = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const yDown = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  // Interactive timer for Screen 2
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Interactive selected skill for Screen 5
  const [selectedSkill, setSelectedSkill] = useState("react");

  // Interactive park pin tooltip for Screen 3
  const [activePin, setActivePin] = useState("printnow");

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const progress = 1 - secondsLeft / (25 * 60);

  return (
    <section
      ref={sectionRef}
      className="px-4 sm:px-6 pt-4 pb-12"
      aria-label="Interactive portfolio preview cards"
    >
      <div className="max-w-6xl mx-auto">
        <div className="bg-paper border border-line rounded-[40px] p-5 sm:p-8 lg:p-10 shadow-card-soft overflow-hidden">
          {/* Small helper header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-park animate-pulse" />
              <span className="text-xs sm:text-sm font-bold text-ink-soft">
                Interactive snapshot — click around every screen
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-ink-muted">
              <span className="w-2.5 h-2.5 rounded-full bg-cobalt" />
              <span className="w-2.5 h-2.5 rounded-full bg-marigold" />
              <span className="w-2.5 h-2.5 rounded-full bg-park" />
              <span className="w-2.5 h-2.5 rounded-full bg-tangerine" />
            </div>
          </div>

          {/* 5 Screens Grid (horizontal scroll on small, 5-column row on desktop) */}
          <div className="flex lg:grid lg:grid-cols-5 gap-5 lg:gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-2 snap-x snap-mandatory -mx-2 px-2 lg:mx-0 lg:px-0">
            {/* 1. COBALT BLUE — Intro Screen */}
            <motion.div
              style={{ y: yUp }}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0 }}
              className="snap-center"
            >
              <MiniDeviceFrame className="bg-cobalt text-paper">
                <ConcentricRings
                  color1="#1F6AFF"
                  color2="#4283FF"
                  color3="#6DA1FF"
                  origin="bottom"
                />

                <div className="relative z-10 px-5 pt-10 flex items-center gap-1.5 text-[11px] font-bold opacity-95">
                  <span className="w-4 h-4 rounded-md bg-marigold text-ink flex items-center justify-center text-[9px] font-black">
                    K
                  </span>
                  <span>KazimOS</span>
                </div>

                <div className="relative z-10 px-5 pt-4">
                  <h3 className="text-[22px] leading-[1.12] font-extrabold tracking-tight">
                    Build &amp; ship bright ideas.
                  </h3>
                  <p className="text-[11px] text-white/80 font-medium mt-2">
                    React, Tailwind &amp; crisp UI motion.
                  </p>
                </div>

                <div className="relative z-10 mt-auto">
                  <HeroBotIcon />
                  <div className="bg-paper rounded-t-[28px] px-4 pt-5 pb-5 -mt-3 text-center border-t border-black/5">
                    <Link
                      to="/work"
                      className="block w-full bg-ink text-paper py-2.5 rounded-full text-xs font-bold hover:bg-marigold hover:text-ink transition-colors"
                    >
                      Explore work
                    </Link>
                  </div>
                </div>
              </MiniDeviceFrame>
            </motion.div>

            {/* 2. MARIGOLD YELLOW — Live Focus Timer Screen */}
            <motion.div
              style={{ y: yDown }}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="snap-center"
            >
              <MiniDeviceFrame className="bg-marigold text-ink">
                <div className="px-5 pt-10 flex items-center justify-between text-[11px] font-bold">
                  <span className="bg-ink/10 px-2.5 py-0.5 rounded-full">
                    {timerRunning ? "Focusing" : "Ready"}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(25 * 60);
                    }}
                    aria-label="Reset focus timer"
                    className="w-6 h-6 rounded-full bg-ink/10 hover:bg-ink/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RotateCcw size={12} />
                  </button>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center px-4">
                  <FocusMascot running={timerRunning} />

                  <p className="font-mono text-[42px] font-extrabold tracking-tight leading-none mt-4 tabular-nums text-ink">
                    {mins}:{secs}
                  </p>
                  <p className="text-[11px] font-semibold text-ink/70 mt-1.5">
                    Deep work sprint
                  </p>

                  {/* Tiny progress track */}
                  <div className="w-full max-w-[160px] h-1.5 rounded-full bg-ink/15 mt-5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-ink"
                      animate={{ width: `${Math.max(4, progress * 100)}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                <div className="px-4 pb-5">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="w-full bg-paper text-ink py-2.5 px-2 rounded-full text-xs font-bold flex items-center justify-between shadow-sm hover:bg-ink hover:text-paper transition-colors cursor-pointer group"
                  >
                    <span className="w-7 h-7 rounded-full bg-ink text-paper group-hover:bg-marigold group-hover:text-ink flex items-center justify-center transition-colors">
                      {timerRunning ? <Pause size={12} /> : <Play size={12} className="ml-0.5" />}
                    </span>
                    <span className="pr-2">
                      {timerRunning ? "Pause sprint" : "Tap to focus"}
                    </span>
                    <span className="w-3" />
                  </button>
                </div>
              </MiniDeviceFrame>
            </motion.div>

            {/* 3. SKY & PARK GREEN — Interactive Project Park */}
            <motion.div
              style={{ y: yUp }}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="snap-center"
            >
              <MiniDeviceFrame className="bg-sky">
                {/* Top HUD */}
                <div className="relative z-20 px-4 pt-10 flex items-center justify-between">
                  <span className="text-[12px] font-extrabold text-ink">
                    Project Park
                  </span>
                  <span className="text-[10px] font-bold bg-paper text-ink px-2 py-0.5 rounded-full shadow-sm">
                    3 live builds
                  </span>
                </div>

                {/* Drifting clouds */}
                <motion.div
                  animate={{ x: [-10, 14, -10] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-20 left-5 w-14 h-5 rounded-full bg-paper z-10"
                >
                  <span className="absolute -top-2.5 left-2.5 w-6 h-6 rounded-full bg-paper" />
                  <span className="absolute -top-1.5 left-6 w-5 h-5 rounded-full bg-paper" />
                </motion.div>
                <motion.div
                  animate={{ x: [10, -12, 10] }}
                  transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-28 right-4 w-12 h-4 rounded-full bg-paper/95 z-10"
                >
                  <span className="absolute -top-2 left-3 w-5 h-5 rounded-full bg-paper/95" />
                </motion.div>

                {/* Sun */}
                <motion.div
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-28 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-marigold shadow-[0_0_0_8px_rgba(255,184,0,0.28)] z-10"
                />

                {/* Rolling Green Park */}
                <div className="relative mt-auto h-[62%] w-full">
                  <div className="absolute -top-6 -left-8 w-[140%] h-24 rounded-[50%] bg-[#13B83F]" />
                  <div className="absolute top-4 inset-x-0 bottom-0 bg-[#1CD14B]" />

                  {/* Winding Cream Path */}
                  <svg
                    viewBox="0 0 220 220"
                    className="absolute inset-0 w-full h-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M-10 215 Q85 150 115 110 T190 25"
                      fill="none"
                      stroke="#FAF7F0"
                      strokeWidth="22"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Tiny Trees */}
                  <div className="absolute top-8 left-4 flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#007D29]" />
                    <div className="w-2 h-5 bg-[#703610] -mt-1 rounded-b" />
                  </div>
                  <div className="absolute top-6 right-5 flex flex-col items-center">
                    <div className="w-7 h-7 rounded-full bg-[#009432]" />
                    <div className="w-2 h-4 bg-[#703610] -mt-1 rounded-b" />
                  </div>

                  {/* Pond */}
                  <div className="absolute top-24 right-4 w-12 h-6 rounded-full bg-cobalt/80 border-2 border-white/50" />

                  {/* Interactive Project Pin 1: PrintNow */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setActivePin("printnow")}
                    className={`absolute top-5 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full text-[10px] font-extrabold shadow-md cursor-pointer transition-colors ${
                      activePin === "printnow"
                        ? "bg-tangerine text-paper ring-2 ring-white"
                        : "bg-paper text-ink"
                    }`}
                  >
                    PrintNow
                  </motion.button>

                  {/* Interactive Project Pin 2: LearnSaathi */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setActivePin("learnsaathi")}
                    className={`absolute top-16 left-5 px-2.5 py-1 rounded-full text-[10px] font-extrabold shadow-md cursor-pointer transition-colors ${
                      activePin === "learnsaathi"
                        ? "bg-cobalt text-paper ring-2 ring-white"
                        : "bg-paper text-ink"
                    }`}
                  >
                    LearnSaathi
                  </motion.button>

                  {/* Interactive Project Pin 3: CivicFix */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setActivePin("civicfix")}
                    className={`absolute bottom-20 right-4 px-2.5 py-1 rounded-full text-[10px] font-extrabold shadow-md cursor-pointer transition-colors ${
                      activePin === "civicfix"
                        ? "bg-ink text-paper ring-2 ring-white"
                        : "bg-paper text-ink"
                    }`}
                  >
                    CivicFix
                  </motion.button>

                  {/* Active Tooltip Pill */}
                  <div className="absolute bottom-3 inset-x-3 bg-paper rounded-2xl p-2.5 shadow-md flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold text-ink truncate">
                        {activePin === "printnow"
                          ? "PrintNow (New)"
                          : activePin === "learnsaathi"
                          ? "LearnSaathi (EdTech)"
                          : "CivicFix (SIH Top 5)"}
                      </p>
                      <p className="text-[9px] text-ink-soft truncate">
                        {activePin === "printnow"
                          ? "QR web printing & Razorpay"
                          : activePin === "learnsaathi"
                          ? "AI learning for grades 6–12"
                          : "Offline-first civic reporting"}
                      </p>
                    </div>
                    <Link
                      to={`/work/${activePin}`}
                      className="shrink-0 bg-ink text-paper px-2.5 py-1.5 rounded-full text-[10px] font-bold hover:bg-cobalt transition-colors"
                    >
                      Open
                    </Link>
                  </div>
                </div>
              </MiniDeviceFrame>
            </motion.div>

            {/* 4. VIVID PARK GREEN — Achievement Badge Screen */}
            <motion.div
              style={{ y: yDown }}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="snap-center"
            >
              <MiniDeviceFrame className="bg-park text-paper">
                <div className="px-5 pt-12 text-center">
                  <span className="inline-flex items-center gap-1 bg-white/18 px-2.5 py-0.5 rounded-full text-[10px] font-bold mb-2">
                    <Trophy size={11} />
                    SIH 2025
                  </span>
                  <h3 className="text-[24px] font-extrabold tracking-tight leading-tight">
                    Great job!
                  </h3>
                  <p className="text-[11px] text-white/85 font-medium mt-1">
                    Top 5 College Team • 250+ DSA
                  </p>
                </div>

                <div className="flex-1 flex items-center justify-center">
                  <RosetteBadge
                    size={128}
                    outerColor="#FFB800"
                    innerColor="#FF4655"
                    coreColor="#FFFFFF"
                    ribbonColor="#0055FF"
                    icon="thumb"
                  />
                </div>

                <div className="px-4 pb-5">
                  <Link
                    to="/about"
                    className="block w-full bg-paper text-ink py-2.5 rounded-full text-xs font-bold text-center shadow-sm hover:bg-marigold transition-colors"
                  >
                    See achievements
                  </Link>
                </div>
              </MiniDeviceFrame>
            </motion.div>

            {/* 5. CRISP WHITE — Interactive Skill Picker Screen */}
            <motion.div
              style={{ y: yUp }}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="snap-center"
            >
              <MiniDeviceFrame className="bg-paper text-ink">
                <div className="px-4 pt-10">
                  <h3 className="text-[18px] font-extrabold tracking-tight leading-tight">
                    Core stack
                  </h3>
                  <p className="text-[10px] font-medium text-ink-muted mt-0.5">
                    Tap a tile to highlight it.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 px-3.5 mt-4">
                  {MINI_SKILLS.map((skill) => {
                    const isSelected = selectedSkill === skill.id;
                    const Icon = skill.icon;
                    return (
                      <motion.button
                        key={skill.id}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setSelectedSkill(skill.id)}
                        className={`relative rounded-2xl p-3 text-left transition-colors cursor-pointer border-2 ${
                          isSelected
                            ? "border-cobalt"
                            : "border-transparent hover:border-line"
                        }`}
                        style={{ backgroundColor: skill.bg }}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="showcaseSkillCheck"
                            transition={SPRING_SNAPPY}
                            className="absolute top-2 right-2 w-4 h-4 rounded-full bg-cobalt text-paper flex items-center justify-center"
                          >
                            <Check size={10} strokeWidth={3} />
                          </motion.span>
                        )}
                        <div
                          className="w-8 h-8 rounded-xl flex items-center justify-center mb-2.5"
                          style={{
                            backgroundColor: skill.color,
                            color: "#FFFFFF",
                          }}
                        >
                          <Icon size={15} />
                        </div>
                        <p className="text-[11px] font-extrabold text-ink leading-tight">
                          {skill.label}
                        </p>
                        <p className="text-[9px] font-semibold text-ink-soft mt-0.5">
                          {skill.sub}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Selected detail footer */}
                <div className="mt-auto px-3.5 pb-4">
                  {(() => {
                    const active =
                      MINI_SKILLS.find((s) => s.id === selectedSkill) ||
                      MINI_SKILLS[0];
                    return (
                      <motion.div
                        key={active.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={SPRING_BOUNCY}
                        className="bg-cream rounded-2xl p-2.5 mb-2.5 flex items-center justify-between"
                      >
                        <span className="text-[10px] font-bold text-ink">
                          Used in: {active.tag}
                        </span>
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: active.color }}
                        />
                      </motion.div>
                    );
                  })()}
                  <Link
                    to="/skills"
                    className="block w-full bg-ink text-paper py-2.5 rounded-full text-xs font-bold text-center hover:bg-cobalt transition-colors"
                  >
                    Open full stack
                  </Link>
                </div>
              </MiniDeviceFrame>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
