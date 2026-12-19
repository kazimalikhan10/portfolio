import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Target,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import {
  ConcentricRings,
  PageTransition,
  Reveal,
} from "../components/MotionPrimitives";
import { SPRING_BOUNCY } from "../utils/motion";
import PrintNowPreview from "../components/PrintNowPreview";
import { PROJECTS } from "../data/portfolio";

export default function ProjectDetail() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[projectIndex];

  if (!project) {
    return (
      <PageTransition>
        <section className="pt-40 pb-24 px-4 sm:px-6 text-center">
          <div className="max-w-lg mx-auto bg-paper border border-line rounded-[36px] p-10 shadow-card-soft">
            <h1 className="text-3xl font-extrabold text-ink">
              Project not found
            </h1>
            <p className="text-ink-soft mt-3">
              That case study doesn&apos;t exist — head back to explore my
              projects.
            </p>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 bg-cobalt text-paper px-6 py-3.5 rounded-full font-bold mt-6"
            >
              <ArrowLeft size={16} />
              Back to Work
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <PageTransition>
      <section className="pt-28 sm:pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Back link */}
          <Link
            to="/work"
            className="inline-flex items-center gap-2 bg-paper border border-line px-4 py-2 rounded-full text-sm font-bold text-ink hover:bg-marigold transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            All projects
          </Link>

          {/* Vibrant Hero Banner */}
          <div
            className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] p-5 sm:p-12 text-paper shadow-card-soft"
            style={{ backgroundColor: project.accent }}
          >
            <ConcentricRings
              color1="rgba(255,255,255,0.08)"
              color2="rgba(255,255,255,0.12)"
              color3="rgba(255,255,255,0.16)"
              origin="bottom"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-w-0">
              <div className="lg:col-span-6 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span className="bg-paper text-ink px-3.5 py-1 rounded-full text-xs font-extrabold">
                    {project.badge}
                  </span>
                  <span className="bg-white/20 px-3.5 py-1 rounded-full text-xs font-bold">
                    {project.year}
                  </span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.03] break-words">
                  {project.title}
                </h1>
                <p className="text-lg sm:text-xl font-bold text-white/90 mt-2">
                  {project.subtitle}
                </p>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed mt-5 max-w-lg">
                  {project.summary}
                </p>

                <div className="flex flex-wrap items-center gap-3 mt-8">
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    transition={SPRING_BOUNCY}
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 rounded-full text-sm font-bold hover:bg-marigold hover:text-ink transition-colors"
                  >
                    Visit Live Site
                    <ExternalLink size={16} />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    transition={SPRING_BOUNCY}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-paper text-ink px-6 py-3.5 rounded-full text-sm font-bold hover:bg-cream transition-colors"
                  >
                    <FaGithub size={16} />
                    Source Code
                  </motion.a>
                </div>
              </div>

              {/* Screenshot inside playful browser window */}
              <div className="lg:col-span-6 min-w-0">
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.45, ...SPRING_BOUNCY }}
                  className="bg-paper rounded-[26px] border-[4px] border-ink overflow-hidden shadow-phone w-full max-w-full"
                >
                  <div className="flex items-center gap-2 px-4 py-3 bg-cream border-b border-line min-w-0">
                    <span className="w-3 h-3 rounded-full bg-coral shrink-0" />
                    <span className="w-3 h-3 rounded-full bg-marigold shrink-0" />
                    <span className="w-3 h-3 rounded-full bg-park shrink-0" />
                    <span className="ml-2 text-[11px] font-mono text-ink-muted truncate min-w-0">
                      {project.live}
                    </span>
                  </div>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} full screenshot`}
                      className="w-full h-auto object-cover"
                    />
                  ) : (
                    <div className="aspect-[16/10] w-full">
                      <PrintNowPreview />
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </div>

          {/* Info Strip */}
          <Reveal delay={0.05} className="mt-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-paper border border-line rounded-[26px] p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
                  Role
                </p>
                <p className="font-display font-bold text-ink mt-1">
                  {project.role}
                </p>
              </div>
              <div className="bg-paper border border-line rounded-[26px] p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
                  Context
                </p>
                <p className="font-display font-bold text-ink mt-1">
                  {project.team}
                </p>
              </div>
              <div className="bg-paper border border-line rounded-[26px] p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
                  Category
                </p>
                <p className="font-display font-bold text-ink mt-1">
                  {project.category}
                </p>
              </div>
              <div className="bg-paper border border-line rounded-[26px] p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
                  Year
                </p>
                <p className="font-display font-bold text-ink mt-1">
                  {project.year}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Problem & Approach */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <Reveal delay={0.08}>
              <div className="bg-paper border border-line rounded-[32px] p-8 h-full shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-coral text-paper flex items-center justify-center mb-5">
                  <Target size={22} />
                </div>
                <h2 className="text-2xl font-extrabold text-ink">
                  The Problem
                </h2>
                <p className="text-ink-soft leading-relaxed mt-3 text-[15px]">
                  {project.problem}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="bg-paper border border-line rounded-[32px] p-8 h-full shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-marigold text-ink flex items-center justify-center mb-5">
                  <Lightbulb size={22} />
                </div>
                <h2 className="text-2xl font-extrabold text-ink">
                  The Approach
                </h2>
                <p className="text-ink-soft leading-relaxed mt-3 text-[15px]">
                  {project.approach}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Highlights & Stack */}
          <Reveal delay={0.14} className="mt-8">
            <div className="bg-paper border border-line rounded-[32px] sm:rounded-[36px] p-6 sm:p-10 shadow-card-soft grid grid-cols-1 lg:grid-cols-12 gap-8 min-w-0">
              <div className="lg:col-span-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-6">
                  What I Built
                </h2>
                <ul className="space-y-4">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 bg-cream/70 rounded-2xl p-4"
                    >
                      <CheckCircle2
                        size={20}
                        className="shrink-0 mt-0.5"
                        style={{ color: project.accent }}
                      />
                      <span className="text-[15px] font-medium text-ink leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4">
                {project.techBreakdown ? (
                  <div className="space-y-4">
                    <h3 className="text-xl font-extrabold text-ink">
                      Architecture &amp; Stack
                    </h3>
                    {project.techBreakdown.map((group) => (
                      <div
                        key={group.label}
                        className="p-4 rounded-2xl border border-line bg-cream/60"
                      >
                        <p
                          className="text-xs font-extrabold uppercase tracking-wider mb-2.5"
                          style={{ color: group.color }}
                        >
                          {group.label}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="px-3 py-1 rounded-full font-bold text-xs"
                              style={{
                                backgroundColor: group.bg,
                                color: group.color,
                              }}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-extrabold text-ink mb-4">
                      Tech Used
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-4 py-2 rounded-full font-bold text-sm"
                          style={{
                            backgroundColor: project.accentSoft,
                            color: project.accent,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </>
                )}

                <div className="mt-8 p-5 rounded-3xl bg-cream border border-line">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted mb-2">
                    Snapshot Metrics
                  </p>
                  <div className="space-y-3">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-ink-soft font-medium">
                          {m.label}
                        </span>
                        <span className="font-display font-extrabold text-ink">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Next Project Card */}
          <Reveal delay={0.16} className="mt-8">
            <motion.div
              whileHover={{ y: -4 }}
              transition={SPRING_BOUNCY}
            >
              <Link
                to={`/work/${nextProject.slug}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-[34px] p-8 text-paper shadow-tactile"
                style={{ backgroundColor: nextProject.accent }}
              >
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider opacity-85">
                    Next Case Study
                  </p>
                  <h3 className="text-3xl font-extrabold mt-1">
                    {nextProject.title} — {nextProject.subtitle}
                  </h3>
                </div>
                <span className="w-14 h-14 rounded-full bg-paper text-ink flex items-center justify-center shrink-0">
                  <ArrowRight size={22} />
                </span>
              </Link>
            </motion.div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
