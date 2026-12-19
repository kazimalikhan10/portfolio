import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandDots } from "./MotionPrimitives";
import { SPRING_SNAPPY } from "../utils/motion";
import { PROFILE } from "../data/portfolio";

const NAV_ITEMS = [
  { to: "/", label: "Home", dot: "#0055FF" },
  { to: "/work", label: "Work", dot: "#00AE38" },
  { to: "/about", label: "About", dot: "#FFB800" },
  { to: "/skills", label: "Skills", dot: "#FF7300" },
  { to: "/contact", label: "Contact", dot: "#7C3AED" },
];

export default function Navbar() {
  const [openForPath, setOpenForPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuOpen = openForPath === pathname;

  const toggleMenu = () => {
    setOpenForPath((prev) => (prev === pathname ? null : pathname));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActivePath = (to) => {
    if (to === "/") return pathname === "/";
    return pathname.startsWith(to);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={SPRING_SNAPPY}
          className={`flex items-center justify-between rounded-full px-4 sm:px-5 py-2.5 border transition-all duration-300 ${
            scrolled
              ? "bg-paper/95 backdrop-blur-md border-ink/10 shadow-[0_14px_34px_-14px_rgba(18,20,23,0.2)]"
              : "bg-paper/90 backdrop-blur-sm border-line shadow-[0_8px_24px_-16px_rgba(18,20,23,0.18)]"
          }`}
          aria-label="Primary navigation"
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-full group"
          >
            <motion.span
              whileHover={{ rotate: 90, scale: 1.08 }}
              transition={SPRING_SNAPPY}
              className="flex items-center justify-center"
            >
              <BrandDots size="sm" />
            </motion.span>
            <span className="font-display font-extrabold text-[17px] tracking-tight text-ink">
              {PROFILE.name}
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1 bg-cream rounded-full p-1 border border-line/70">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    active ? "text-paper" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: item.dot }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {item.label}
                  </span>
                </NavLink>
              );
            })}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-1.5 bg-ink text-paper px-5 py-2.5 rounded-full text-sm font-bold hover:bg-cobalt transition-colors group"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <button
              type="button"
              onClick={toggleMenu}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="md:hidden w-10 h-10 rounded-full bg-cream border border-line flex items-center justify-center text-ink hover:bg-marigold transition-colors cursor-pointer"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={SPRING_SNAPPY}
              className="md:hidden mt-3 bg-paper border border-line rounded-3xl p-4 shadow-[0_24px_48px_-16px_rgba(18,20,23,0.22)]"
            >
              <div className="grid gap-1.5">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isActivePath(item.to);
                  return (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, ...SPRING_SNAPPY }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setOpenForPath(null)}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-2xl font-display font-bold text-base transition-colors ${
                          active
                            ? "text-paper"
                            : "bg-cream/60 text-ink hover:bg-cream"
                        }`}
                        style={active ? { backgroundColor: item.dot } : undefined}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className="w-3 h-3 rounded-full"
                            style={{
                              backgroundColor: active ? "#FFFFFF" : item.dot,
                            }}
                          />
                          {item.label}
                        </span>
                        <ArrowUpRight size={18} />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-3 pt-3 border-t border-line flex items-center justify-between px-2">
                <span className="text-xs font-semibold text-ink-muted">
                  {PROFILE.location}
                </span>
                <a
                  href={PROFILE.resumePath}
                  download
                  className="text-xs font-bold text-cobalt hover:underline"
                >
                  Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
