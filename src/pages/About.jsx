import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download, GraduationCap, MapPin } from "lucide-react";
import {
  AnimatedCounter,
  PageTransition,
  Reveal,
  RosetteBadge,
  SparkleIcon,
} from "../components/MotionPrimitives";
import { SPRING_BOUNCY } from "../utils/motion";
import {
  ACHIEVEMENTS,
  JOURNEY,
  PROFILE,
  STATS,
} from "../data/portfolio";

export default function About() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <PageTransition>
      <section className="pt-32 sm:pt-36 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Intro Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16 min-w-0">
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <motion.div
                initial={{ opacity: 0, rotate: -3, scale: 0.94 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                transition={SPRING_BOUNCY}
                className="relative w-full max-w-[340px]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-park rounded-[38px] -translate-x-3 translate-y-3"
                />
                <div className="relative bg-paper border-[4px] border-ink rounded-[38px] p-3 shadow-phone">
                  <div className="rounded-[26px] overflow-hidden aspect-[4/4.6]">
                    <img
                      src={PROFILE.avatar}
                      alt="Kazim Ali smiling portrait"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex items-center justify-between px-2 pt-3 pb-1">
                    <span className="text-xs font-extrabold text-ink inline-flex items-center gap-1.5">
                      <MapPin size={13} className="text-cobalt" />
                      {PROFILE.location}
                    </span>
                    <span className="text-xs font-extrabold text-park">
                      Class of &apos;27
                    </span>
                  </div>
                </div>
                <SparkleIcon
                  color="#FFB800"
                  size={44}
                  className="absolute -top-5 -right-5 pointer-events-none"
                />
              </motion.div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 bg-marigold text-ink px-4 py-1.5 rounded-full text-xs font-extrabold mb-4">
                <GraduationCap size={14} />
                About Me
              </span>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-ink leading-[1.04]">
                Curious builder, DSA solver, frontend craftsperson.
              </h1>
              <p className="text-base sm:text-lg text-ink-soft leading-relaxed mt-5 font-medium">
                I&apos;m Kazim Ali, a Computer Science undergraduate at{" "}
                <strong className="text-ink">
                  Netaji Subhash Engineering College
                </strong>{" "}
                (B.Tech CSE, 2023–2027). I care about two things equally: solid
                engineering fundamentals underneath, and joyful, snappy
                interfaces on top.
              </p>
              <p className="text-base sm:text-lg text-ink-soft leading-relaxed mt-4 font-medium">
                I spend most of my days building responsive web apps with
                React.js and Tailwind CSS, solving Data Structures &amp;
                Algorithms problems in C++ on LeetCode, and exploring Next.js to
                round out my full-stack toolkit.
              </p>

              <div className="flex flex-wrap gap-3 mt-8">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_BOUNCY}
                  href={PROFILE.resumePath}
                  download
                  className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 rounded-full font-bold text-sm hover:bg-cobalt transition-colors"
                >
                  <Download size={16} />
                  Download Resume
                </motion.a>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} transition={SPRING_BOUNCY}>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-paper border-2 border-ink/12 text-ink px-6 py-3.5 rounded-full font-bold text-sm hover:bg-marigold hover:border-marigold transition-colors"
                  >
                    Let&apos;s connect
                    <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
            {STATS.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 0.06}>
                <div
                  className="rounded-[28px] p-6 shadow-tactile h-full"
                  style={{ backgroundColor: stat.bg, color: stat.text }}
                >
                  <p className="font-display font-extrabold text-3xl sm:text-4xl">
                    <AnimatedCounter
                      value={stat.numeric}
                      prefix={stat.prefix || ""}
                      suffix={stat.suffix || ""}
                      decimals={stat.decimals || 0}
                    />
                  </p>
                  <p className="font-bold text-sm sm:text-base mt-1">
                    {stat.label}
                  </p>
                  <p className="text-xs opacity-80 mt-0.5">{stat.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Achievements Wall with Rosette Badges */}
          <Reveal className="mb-20">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 bg-park text-paper px-4 py-1.5 rounded-full text-xs font-extrabold mb-3">
                Highlights
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
                Achievements &amp; Badges
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {ACHIEVEMENTS.map((ach, idx) => (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.08, ...SPRING_BOUNCY }}
                  whileHover={{ y: -6 }}
                  className="bg-paper border border-line rounded-[34px] p-7 text-center shadow-card-soft flex flex-col items-center"
                >
                  <div
                    className="w-full rounded-[26px] py-7 mb-6 flex items-center justify-center"
                    style={{ backgroundColor: ach.color }}
                  >
                    <RosetteBadge
                      size={104}
                      outerColor="#FFB800"
                      innerColor={ach.color === "#FFB800" ? "#FF4655" : "#FF4655"}
                      coreColor="#FFFFFF"
                      ribbonColor={ach.color === "#0055FF" ? "#121417" : "#0055FF"}
                      icon={ach.icon}
                    />
                  </div>
                  <h3 className="text-2xl font-extrabold text-ink">
                    {ach.title}
                  </h3>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted mt-1">
                    {ach.subtitle}
                  </p>
                  <p className="text-sm text-ink-soft leading-relaxed mt-3">
                    {ach.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </Reveal>

          {/* Animated Scroll-Drawn Journey Timeline */}
          <div ref={timelineRef}>
            <Reveal className="mb-10">
              <span className="inline-flex items-center gap-2 bg-cobalt text-paper px-4 py-1.5 rounded-full text-xs font-extrabold mb-3">
                Timeline
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
                Education &amp; Milestones
              </h2>
            </Reveal>

            <div className="relative pl-8 sm:pl-12">
              {/* Background track */}
              <div
                aria-hidden="true"
                className="absolute left-3 sm:left-4 top-2 bottom-2 w-1.5 rounded-full bg-line"
              />
              {/* Animated drawn line */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScale, originY: 0 }}
                className="absolute left-3 sm:left-4 top-2 bottom-2 w-1.5 rounded-full bg-cobalt"
              />

              <div className="space-y-6">
                {JOURNEY.map((step, idx) => (
                  <Reveal key={step.year + step.title} delay={idx * 0.06}>
                    <motion.div
                      whileHover={{ x: 6 }}
                      transition={SPRING_BOUNCY}
                      className="relative bg-paper border border-line rounded-[28px] p-6 sm:p-7 shadow-sm"
                    >
                      {/* Colored Timeline Node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] sm:-left-[41px] top-8 w-5 h-5 rounded-full border-[4px] border-cream shadow-sm"
                        style={{ backgroundColor: step.color }}
                      />

                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span
                          className="text-xs font-extrabold px-3 py-1 rounded-full text-paper"
                          style={{
                            backgroundColor: step.color,
                            color: step.color === "#FFB800" ? "#121417" : "#FFFFFF",
                          }}
                        >
                          {step.year}
                        </span>
                        <span className="text-xs font-bold text-ink-muted bg-cream px-3 py-1 rounded-full">
                          {step.tag}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-ink">
                        {step.title}
                      </h3>
                      <p className="text-sm font-bold text-ink-soft mt-1">
                        {step.subtitle}
                      </p>
                      <p className="text-[15px] text-ink-soft leading-relaxed mt-3">
                        {step.description}
                      </p>
                    </motion.div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
