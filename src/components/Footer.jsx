import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import {
  BrandDots,
  ConcentricRings,
} from "./MotionPrimitives";
import { SPRING_BOUNCY } from "../utils/motion";
import { PROFILE } from "../data/portfolio";

const SOCIALS = [
  {
    label: "GitHub",
    href: PROFILE.github,
    icon: FaGithub,
    bg: "#121417",
    color: "#FFFFFF",
  },
  {
    label: "LinkedIn",
    href: PROFILE.linkedin,
    icon: FaLinkedinIn,
    bg: "#0055FF",
    color: "#FFFFFF",
  },
  {
    label: "WhatsApp",
    href: PROFILE.whatsapp,
    icon: MessageCircle,
    bg: "#00AE38",
    color: "#FFFFFF",
  },
  {
    label: "Instagram",
    href: PROFILE.instagram,
    icon: FaInstagram,
    bg: "#FF4655",
    color: "#FFFFFF",
  },
  {
    label: "Email",
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
    bg: "#FFB800",
    color: "#121417",
  },
];

export default function Footer() {
  return (
    <footer className="px-4 sm:px-6 pt-12 pb-10 mt-10">
      <div className="max-w-6xl mx-auto">
        {/* Vibrant Cobalt CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[36px] bg-cobalt text-paper px-7 sm:px-12 py-12 sm:py-16 shadow-card-soft mb-8"
        >
          <ConcentricRings
            color1="#1B66FF"
            color2="#3E7FFF"
            color3="#699EFF"
            origin="bottom"
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 bg-white/18 backdrop-blur-sm text-paper px-3.5 py-1.5 rounded-full text-xs font-bold mb-5">
                <span className="w-2 h-2 rounded-full bg-marigold animate-pulse" />
                {PROFILE.availability}
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight">
                Let&apos;s build something people love to click.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} transition={SPRING_BOUNCY}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-ink text-paper px-7 py-4 rounded-full font-bold text-[15px] hover:bg-marigold hover:text-ink transition-colors shadow-[0_6px_0_0_rgba(18,20,23,0.28)]"
                >
                  Say hello
                  <ArrowUpRight size={18} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} transition={SPRING_BOUNCY}>
                <a
                  href={PROFILE.resumePath}
                  download
                  className="inline-flex items-center gap-2 bg-paper text-ink px-6 py-4 rounded-full font-bold text-[15px] hover:bg-cream transition-colors"
                >
                  Resume PDF
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Clean Bar */}
        <div className="bg-paper border border-line rounded-[28px] px-6 sm:px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandDots size="sm" />
              <span className="font-display font-extrabold text-lg text-ink">
                {PROFILE.name}
              </span>
            </Link>
            <p className="text-sm text-ink-soft">
              B.Tech CSE &apos;27 • Frontend Developer • React &amp; C++
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-ink-soft">
            <Link to="/" className="hover:text-cobalt transition-colors">
              Home
            </Link>
            <Link to="/work" className="hover:text-park transition-colors">
              Work
            </Link>
            <Link to="/about" className="hover:text-tangerine transition-colors">
              About
            </Link>
            <Link to="/skills" className="hover:text-ink transition-colors">
              Skills
            </Link>
            <Link to="/contact" className="hover:text-berry transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            {SOCIALS.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={
                    social.href.startsWith("mailto")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.93 }}
                  transition={SPRING_BOUNCY}
                  className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm"
                  style={{
                    backgroundColor: social.bg,
                    color: social.color,
                  }}
                >
                  <Icon size={17} />
                </motion.a>
              );
            })}
          </div>
        </div>

        <p className="text-center text-xs font-medium text-ink-muted mt-5">
          © {new Date().getFullYear()} {PROFILE.name}. Crafted with React,
          Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}
