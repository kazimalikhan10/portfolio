import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import {
  ConcentricRings,
  PageTransition,
  Reveal,
  SparkleIcon,
} from "../components/MotionPrimitives";
import { SPRING_BOUNCY } from "../utils/motion";
import { PROFILE } from "../data/portfolio";

const CHANNELS = [
  {
    id: "email",
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    copyable: PROFILE.email,
    bg: "#0055FF",
    text: "#FFFFFF",
    icon: Mail,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: PROFILE.phone,
    href: PROFILE.whatsapp,
    copyable: PROFILE.phone,
    bg: "#00AE38",
    text: "#FFFFFF",
    icon: MessageCircle,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: PROFILE.linkedinLabel,
    href: PROFILE.linkedin,
    bg: "#FFB800",
    text: "#121417",
    icon: FaLinkedinIn,
  },
  {
    id: "github",
    label: "GitHub",
    value: PROFILE.githubLabel,
    href: PROFILE.github,
    bg: "#121417",
    text: "#FFFFFF",
    icon: FaGithub,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: PROFILE.instagramLabel,
    href: PROFILE.instagram,
    bg: "#FF4655",
    text: "#FFFFFF",
    icon: FaInstagram,
  },
];

export default function Contact() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <PageTransition>
      <section className="pt-32 sm:pt-36 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12 relative">
            <SparkleIcon
              color="#00AE38"
              size={40}
              className="hidden sm:block absolute -top-2 right-12 pointer-events-none"
            />
            <span className="inline-flex items-center gap-2 bg-berry text-paper px-4 py-1.5 rounded-full text-xs font-extrabold mb-4">
              <span className="w-2 h-2 rounded-full bg-marigold animate-pulse" />
              Get in touch
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-ink leading-[1.03] max-w-2xl">
              Let&apos;s build something together.
            </h1>
            <p className="text-base sm:text-lg text-ink-soft max-w-xl mt-4 font-medium">
              Open to internships, freelance frontend projects, hackathon
              teams, and good conversations about React or DSA.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-w-0">
            {/* Left: Vibrant Channel Cards */}
            <div className="lg:col-span-5 space-y-4 min-w-0 w-full">
              {CHANNELS.map((ch, idx) => {
                const Icon = ch.icon;
                const isCopied = copiedId === ch.id;
                return (
                  <Reveal key={ch.id} delay={idx * 0.05} className="min-w-0 w-full">
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={SPRING_BOUNCY}
                      className="bg-paper border border-line rounded-[26px] p-3.5 sm:p-4 flex items-center gap-3 sm:gap-4 shadow-sm w-full min-w-0"
                    >
                      <a
                        href={ch.href}
                        target={ch.href.startsWith("mailto") ? undefined : "_blank"}
                        rel={
                          ch.href.startsWith("mailto")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0 group"
                      >
                        <span
                          className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                          style={{ backgroundColor: ch.bg, color: ch.text }}
                        >
                          <Icon size={19} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-ink-muted">
                            {ch.label}
                          </p>
                          <p className="font-display font-bold text-sm sm:text-[15px] text-ink truncate group-hover:text-cobalt transition-colors">
                            {ch.value}
                          </p>
                        </div>
                      </a>

                      {ch.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(ch.id, ch.copyable)}
                          aria-label={`Copy ${ch.label}`}
                          className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0 ${
                            isCopied
                              ? "bg-park text-paper"
                              : "bg-cream text-ink hover:bg-marigold"
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check size={12} />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy size={12} />
                              Copy
                            </>
                          )}
                        </button>
                      )}
                    </motion.div>
                  </Reveal>
                );
              })}

              {/* Small Location Card — high-contrast cobalt rings */}
              <Reveal delay={0.3}>
                <div className="relative overflow-hidden bg-cobalt text-paper rounded-[28px] p-5 sm:p-6 mt-2 w-full">
                  <ConcentricRings
                    color1="#0044CC"
                    color2="#0B50DE"
                    color3="#195FF0"
                    origin="bottom"
                  />
                  <div className="relative z-10 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-marigold text-ink flex items-center justify-center shrink-0">
                      <MapPin size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-extrabold text-base text-paper">
                        {PROFILE.location}
                      </p>
                      <p className="text-xs text-white/90 font-medium">
                        Usually replies within 24 hours.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: Crisp Message Form */}
            <div className="lg:col-span-7 min-w-0 w-full">
              <Reveal delay={0.1}>
                <div className="bg-paper border border-line rounded-[36px] p-7 sm:p-10 shadow-card-soft">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-2">
                    Send a message
                  </h2>
                  <p className="text-sm text-ink-soft font-medium mb-7">
                    Drop a quick note about your idea, role, or project.
                  </p>

                  <form
                    action={PROFILE.formAction}
                    method="POST"
                    className="space-y-5"
                  >
                    <input type="hidden" name="_captcha" value="false" />
                    <input
                      type="hidden"
                      name="_next"
                      value="https://kazimali-portfolio.vercel.app"
                    />

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-extrabold uppercase tracking-wider text-ink-muted mb-2"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          required
                          placeholder="e.g. Rohan Sharma"
                          className="w-full bg-cream border-2 border-transparent focus:border-cobalt focus:bg-paper rounded-2xl px-5 py-3.5 text-[15px] font-medium text-ink outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-extrabold uppercase tracking-wider text-ink-muted mb-2"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          required
                          placeholder="rohan@example.com"
                          className="w-full bg-cream border-2 border-transparent focus:border-cobalt focus:bg-paper rounded-2xl px-5 py-3.5 text-[15px] font-medium text-ink outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-extrabold uppercase tracking-wider text-ink-muted mb-2"
                      >
                        Topic (optional)
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="_subject"
                        placeholder="Internship, collaboration, or say hi!"
                        className="w-full bg-cream border-2 border-transparent focus:border-cobalt focus:bg-paper rounded-2xl px-5 py-3.5 text-[15px] font-medium text-ink outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-extrabold uppercase tracking-wider text-ink-muted mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows="5"
                        required
                        placeholder="Tell me a bit about what you're building..."
                        className="w-full bg-cream border-2 border-transparent focus:border-cobalt focus:bg-paper rounded-2xl px-5 py-4 text-[15px] font-medium text-ink outline-none transition-colors resize-none"
                      />
                    </div>

                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_BOUNCY}
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 bg-ink text-paper py-4 rounded-full font-bold text-base hover:bg-cobalt transition-colors shadow-[0_5px_0_0_rgba(18,20,23,0.16)] cursor-pointer"
                    >
                      <Send size={17} />
                      Send Message
                    </motion.button>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
