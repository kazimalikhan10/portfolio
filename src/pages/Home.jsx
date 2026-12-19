import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import ShowcasePhones from "../components/ShowcasePhones";
import PrintNowPreview from "../components/PrintNowPreview";
import {
  AnimatedCounter,
  PageTransition,
  Reveal,
  RosetteBadge,
  SparkleIcon,
} from "../components/MotionPrimitives";
import { EASE_SMOOTH, SPRING_BOUNCY } from "../utils/motion";
import {
  MARQUEE_ITEMS,
  PROFILE,
  PROJECTS,
  STATS,
} from "../data/portfolio";

export default function Home() {
  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="relative pt-32 sm:pt-36 pb-10 px-4 sm:px-6 overflow-hidden">
        {/* Soft warm dot grid background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-dots-warm opacity-60 pointer-events-none"
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-w-0">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                className="inline-flex flex-wrap items-center gap-2 mb-6"
              >
                <span className="inline-flex items-center gap-2 bg-paper border border-line px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-ink shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-park animate-pulse" />
                  {PROFILE.availability}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-marigold text-ink px-3.5 py-2 rounded-full text-xs font-extrabold">
                  <MapPin size={13} />
                  India
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_SMOOTH }}
                className="text-[44px] sm:text-[62px] lg:text-[72px] font-extrabold leading-[1.01] tracking-[-0.035em] text-ink"
              >
                Hi, I&apos;m Kazim.
                <br />
                I craft{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-cobalt">playful</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.45, ease: EASE_SMOOTH }}
                    className="absolute left-0 right-0 bottom-1.5 sm:bottom-2 h-3 sm:h-4 bg-marigold/70 origin-left -z-0 rounded-full"
                  />
                </span>
                , fast web apps.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE_SMOOTH }}
                className="text-base sm:text-lg text-ink-soft leading-relaxed max-w-xl mt-6 font-medium"
              >
                {PROFILE.summary}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22, ease: EASE_SMOOTH }}
                className="flex flex-wrap items-center gap-3.5 mt-8"
              >
                <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} transition={SPRING_BOUNCY}>
                  <Link
                    to="/work"
                    className="inline-flex items-center gap-2 bg-ink text-paper px-7 py-4 rounded-full font-bold text-[15px] hover:bg-cobalt transition-colors shadow-[0_6px_0_0_rgba(18,20,23,0.18)]"
                  >
                    See my projects
                    <ArrowRight size={18} />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} transition={SPRING_BOUNCY}>
                  <a
                    href={PROFILE.resumePath}
                    download
                    className="inline-flex items-center gap-2 bg-paper text-ink border-2 border-ink/12 px-6 py-4 rounded-full font-bold text-[15px] hover:bg-marigold hover:border-marigold transition-colors"
                  >
                    <Download size={17} />
                    Download Resume
                  </a>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Framed Portrait Card with Playful Stickers */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ...SPRING_BOUNCY }}
                className="relative w-full max-w-[360px]"
              >
                {/* Offset vibrant backing card */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-marigold rounded-[40px] translate-x-3 translate-y-3 border-2 border-ink/10"
                />

                {/* Main portrait card */}
                <div className="relative bg-cobalt rounded-[40px] p-3.5 border-[4px] border-ink shadow-phone overflow-hidden">
                  <div className="rounded-[28px] overflow-hidden aspect-[4/4.6] bg-cream">
                    <img
                      src={PROFILE.avatar}
                      alt="Kazim Ali portrait"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Bottom identity strip inside frame */}
                  <div className="flex items-center justify-between pt-3.5 px-1.5 text-paper">
                    <div>
                      <p className="font-display font-extrabold text-base leading-tight">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs text-white/80 font-medium">
                        B.Tech CSE • NSEC &apos;27
                      </p>
                    </div>
                    <span className="bg-marigold text-ink px-3 py-1.5 rounded-full text-xs font-extrabold">
                      React &amp; C++
                    </span>
                  </div>
                </div>

                {/* Floating Sparkle Sticker */}
                <div className="absolute -top-6 -left-5 pointer-events-none">
                  <SparkleIcon color="#FF7300" size={44} />
                </div>

                {/* Floating Mini Rosette Badge — positioned clear of bottom pill */}
                <div className="absolute -top-7 -right-6 hidden sm:block z-20">
                  <RosetteBadge
                    size={76}
                    outerColor="#00AE38"
                    innerColor="#FFB800"
                    coreColor="#FFFFFF"
                    ribbonColor="#FF4655"
                    icon="code"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE 5-CARD INTERACTIVE SHOWCASE */}
      <ShowcasePhones />

      {/* COLOR-BLOCKED MARQUEE RIBBON */}
      <section className="py-6 overflow-hidden" aria-label="Skills and highlights">
        <div className="animate-marquee gap-3.5">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span
                key={`${item.label}-${idx}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-display font-extrabold text-base sm:text-lg tracking-tight shrink-0 mx-1.5 border border-black/5 shadow-sm"
                style={{
                  backgroundColor: item.color,
                  color: item.text,
                }}
              >
                <span className="w-2 h-2 rounded-full bg-current opacity-70" />
                {item.label}
              </span>
            )
          )}
        </div>
      </section>

      {/* STATS COLOR BLOCKS */}
      <section className="px-4 sm:px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {STATS.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 0.06}>
                <motion.div
                  whileHover={{ y: -6, rotate: idx % 2 === 0 ? -1 : 1 }}
                  transition={SPRING_BOUNCY}
                  className="rounded-[30px] p-6 sm:p-7 h-full relative overflow-hidden shadow-tactile"
                  style={{ backgroundColor: stat.bg, color: stat.text }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-8 -bottom-8 w-28 h-28 rounded-full opacity-40"
                    style={{ backgroundColor: stat.accent }}
                  />
                  <p className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight relative z-10">
                    <AnimatedCounter
                      value={stat.numeric}
                      prefix={stat.prefix || ""}
                      suffix={stat.suffix || ""}
                      decimals={stat.decimals || 0}
                    />
                  </p>
                  <p className="font-display font-bold text-base sm:text-lg mt-2 relative z-10">
                    {stat.label}
                  </p>
                  <p className="text-xs sm:text-sm font-medium opacity-80 mt-0.5 relative z-10">
                    {stat.sub}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK PREVIEW */}
      <section className="px-4 sm:px-6 py-14">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-2 bg-park text-paper px-3.5 py-1.5 rounded-full text-xs font-extrabold mb-3">
                  Selected Work
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
                  Built with care &amp; real users in mind.
                </h2>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 font-bold text-ink hover:text-cobalt transition-colors shrink-0"
              >
                View all projects
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-7">
            {PROJECTS.map((project, idx) => {
              const isSpotlight = idx === 0;
              return (
                <Reveal
                  key={project.slug}
                  delay={idx * 0.08}
                  className={isSpotlight ? "lg:col-span-2" : ""}
                >
                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={SPRING_BOUNCY}
                    className={`bg-paper border border-line rounded-[32px] sm:rounded-[36px] overflow-hidden shadow-card-soft h-full group min-w-0 ${
                      isSpotlight
                        ? "grid grid-cols-1 lg:grid-cols-12"
                        : "flex flex-col"
                    }`}
                  >
                    {/* Color-framed screenshot / preview stage */}
                    <div
                      className={`p-5 sm:p-6 relative overflow-hidden flex flex-col justify-between ${
                        isSpotlight ? "lg:col-span-7" : ""
                      }`}
                      style={{ backgroundColor: project.accent }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="bg-paper text-ink px-3.5 py-1 rounded-full text-xs font-extrabold">
                          {project.badge}
                        </span>
                        <span className="text-xs font-bold text-paper/90">
                          {project.year}
                        </span>
                      </div>
                      <Link
                        to={`/work/${project.slug}`}
                        className="block rounded-[22px] overflow-hidden border-[3px] border-ink/15 bg-paper aspect-[16/10] shadow-lg"
                      >
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={`${project.title} interface screenshot`}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.02]">
                            <PrintNowPreview compact />
                          </div>
                        )}
                      </Link>
                    </div>

                    {/* Card body */}
                    <div
                      className={`p-6 sm:p-8 flex flex-col flex-1 ${
                        isSpotlight ? "lg:col-span-5 lg:justify-center" : ""
                      }`}
                    >
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm font-bold text-ink-muted mt-1">
                        {project.subtitle}
                      </p>
                      <p className="text-[15px] text-ink-soft leading-relaxed mt-4 flex-1">
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-5">
                        {project.tech.slice(0, isSpotlight ? 7 : 4).map((t) => (
                          <span
                            key={t}
                            className="text-xs font-bold px-3 py-1.5 rounded-full bg-cream border border-line text-ink"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 mt-7 pt-5 border-t border-line">
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 bg-ink text-paper px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold hover:bg-cobalt transition-colors whitespace-nowrap"
                        >
                          Case Study
                          <ArrowRight size={14} />
                        </Link>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-cream text-ink px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold hover:bg-marigold transition-colors whitespace-nowrap"
                        >
                          Live
                          <ExternalLink size={13} />
                        </a>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-cream text-ink hover:bg-ink hover:text-paper transition-colors ml-auto shrink-0"
                        >
                          <FaGithub size={17} />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPLORE MORE PAGES STRIP */}
      <section className="px-4 sm:px-6 pt-4 pb-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                to: "/about",
                title: "My Journey",
                desc: "Education, Smart India Hackathon Top 5 story, and achievements.",
                bg: "#FFB800",
                text: "#121417",
                label: "About page",
              },
              {
                to: "/skills",
                title: "Stack & CS Lab",
                desc: "Interactive skill picker, core CS subjects, and a live focus timer.",
                bg: "#00AE38",
                text: "#FFFFFF",
                label: "Skills page",
              },
              {
                to: "/contact",
                title: "Work Together",
                desc: "Direct WhatsApp, email copy button, and a quick message form.",
                bg: "#FF7300",
                text: "#FFFFFF",
                label: "Contact page",
              },
            ].map((card, idx) => (
              <Reveal key={card.to} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_BOUNCY}
                  className="h-full"
                >
                  <Link
                    to={card.to}
                    className="rounded-[32px] p-7 flex flex-col justify-between min-h-[210px] shadow-tactile h-full group"
                    style={{ backgroundColor: card.bg, color: card.text }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider opacity-85">
                        {card.label}
                      </span>
                      <span className="w-10 h-10 rounded-full bg-paper text-ink flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-extrabold tracking-tight mt-6">
                        {card.title}
                      </h3>
                      <p className="text-sm font-medium opacity-90 mt-2 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
