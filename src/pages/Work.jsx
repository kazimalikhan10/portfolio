import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import {
  PageTransition,
  Reveal,
  SparkleIcon,
} from "../components/MotionPrimitives";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../utils/motion";
import PrintNowPreview from "../components/PrintNowPreview";
import { PROJECTS } from "../data/portfolio";

const FILTERS = ["All", "Full-Stack Web", "AI & EdTech", "Civic Tech"];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <PageTransition>
      <section className="pt-32 sm:pt-36 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 bg-park text-paper px-4 py-1.5 rounded-full text-xs font-extrabold mb-4">
                <Sparkles size={13} />
                Selected Work
              </span>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-ink leading-[1.03]">
                Projects I&apos;m proud of.
              </h1>
              <p className="text-base sm:text-lg text-ink-soft max-w-xl mt-4 font-medium">
                Real-world platforms built with React.js, Tailwind CSS, and
                thoughtful user flows — click any card to read the full case
                study.
              </p>
            </div>

            {/* Filter Pills — consistent standalone style with /skills */}
            <div className="flex flex-wrap items-center gap-2 md:justify-end">
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0 ${
                      active
                        ? "text-paper"
                        : "bg-paper border border-line text-ink-soft hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="workFilterPill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-full bg-cobalt"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtered Projects */}
          <motion.div layout className="grid gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.98 }}
                  transition={SPRING_BOUNCY}
                  className="bg-paper border border-line rounded-[32px] sm:rounded-[38px] overflow-hidden shadow-card-soft grid grid-cols-1 lg:grid-cols-12 group min-w-0"
                >
                  {/* Image stage */}
                  <div
                    className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                    style={{ backgroundColor: project.accent }}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span className="bg-paper text-ink px-3.5 py-1 rounded-full text-xs font-extrabold">
                        {project.category}
                      </span>
                      <span className="text-xs font-extrabold text-paper/90">
                        {project.year} • {project.badge}
                      </span>
                    </div>
                    <Link
                      to={`/work/${project.slug}`}
                      className="block rounded-[24px] overflow-hidden border-[3px] border-ink/15 bg-paper aspect-[16/10] shadow-xl"
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.02]">
                          <PrintNowPreview compact />
                        </div>
                      )}
                    </Link>
                  </div>

                  {/* Content stage */}
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
                      {project.role} • {project.team}
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mt-2">
                      {project.title}
                    </h2>
                    <p className="text-base font-bold text-ink-soft mt-1">
                      {project.subtitle}
                    </p>
                    <p className="text-[15px] text-ink-soft leading-relaxed mt-5">
                      {project.summary}
                    </p>

                    {/* Mini stats */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-6">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="bg-cream rounded-2xl p-2.5 sm:p-3 border border-line/70 min-w-0"
                        >
                          <p className="font-display font-extrabold text-[11px] sm:text-sm md:text-base text-ink leading-tight break-words">
                            {m.value}
                          </p>
                          <p className="text-[10px] sm:text-[11px] font-semibold text-ink-muted mt-0.5 leading-tight truncate">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-bold px-3 py-1.5 rounded-full bg-cream border border-line text-ink"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 mt-8">
                      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} transition={SPRING_BOUNCY}>
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 bg-ink text-paper px-4 sm:px-6 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold hover:bg-cobalt transition-colors whitespace-nowrap"
                        >
                          Case Study
                          <ArrowRight size={15} />
                        </Link>
                      </motion.div>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-cream text-ink px-4 sm:px-5 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold hover:bg-marigold transition-colors whitespace-nowrap"
                      >
                        Live Demo
                        <ExternalLink size={14} />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-cream text-ink hover:bg-ink hover:text-paper transition-colors shrink-0 ml-auto sm:ml-0"
                      >
                        <FaGithub size={18} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Currently Building / Lab Card (Honest, no fabricated projects) */}
          <Reveal delay={0.12} className="mt-10">
            <div className="relative overflow-hidden bg-marigold rounded-[36px] p-8 sm:p-10 text-ink shadow-tactile flex flex-col md:flex-row md:items-center justify-between gap-6">
              <SparkleIcon
                color="#FFFFFF"
                size={52}
                className="absolute top-4 right-8 opacity-60 pointer-events-none"
              />
              <div className="max-w-2xl relative z-10">
                <span className="inline-flex items-center gap-1.5 bg-ink text-paper px-3.5 py-1.5 rounded-full text-xs font-extrabold mb-3">
                  <FlaskConical size={13} />
                  In the Lab
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Currently exploring Next.js &amp; full-stack builds.
                </h3>
                <p className="text-[15px] font-medium text-ink/80 mt-2 leading-relaxed">
                  Alongside grinding C++ DSA on LeetCode, I&apos;m leveling up
                  with Next.js, MongoDB, MySQL, and playful UI motion systems.
                  More projects shipping soon — follow my progress on GitHub.
                </p>
              </div>
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_BOUNCY}
                href="https://github.com/kazimalikhan10"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-2 bg-paper text-ink px-6 py-4 rounded-full font-bold text-sm hover:bg-ink hover:text-paper transition-colors shrink-0 self-start md:self-auto"
              >
                <FaGithub size={17} />
                Follow on GitHub
              </motion.a>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
