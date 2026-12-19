import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
import { EASE_SMOOTH, SPRING_BOUNCY } from "../utils/motion";

export function ScrollColorBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[4px] origin-left z-[60] pointer-events-none"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #0055FF 0%, #FFB800 35%, #00AE38 70%, #FF7300 100%)",
      }}
    />
  );
}

export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.24, ease: EASE_SMOOTH }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.55,
        delay,
        ease: EASE_SMOOTH,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 0.65,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = null;
    let frameId;

    const tick = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = (timestamp - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, duration]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function ConcentricRings({
  color1 = "#1F6AFF",
  color2 = "#4283FF",
  color3 = "#6DA1FF",
  className = "",
  origin = "bottom",
}) {
  const posClass =
    origin === "center"
      ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      : "-bottom-20 left-1/2 -translate-x-1/2";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        animate={{ scale: [1, 1.045, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute ${posClass} w-[135%] aspect-square rounded-full opacity-90`}
        style={{ backgroundColor: color1 }}
      />
      <motion.div
        animate={{ scale: [1, 1.07, 1] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.35,
        }}
        className={`absolute ${posClass} w-[98%] aspect-square rounded-full opacity-90`}
        style={{ backgroundColor: color2 }}
      />
      <motion.div
        animate={{ scale: [1, 1.09, 1] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.7,
        }}
        className={`absolute ${posClass} w-[66%] aspect-square rounded-full opacity-90`}
        style={{ backgroundColor: color3 }}
      />
    </div>
  );
}

export function RosetteBadge({
  outerColor = "#FFB800",
  innerColor = "#FF4655",
  coreColor = "#FFFFFF",
  ribbonColor = "#0055FF",
  size = 112,
  icon = "thumb",
  className = "",
}) {
  const points = 16;
  const outerR = 46;
  const innerR = 39;
  const cx = 50;
  const cy = 46;

  let path = "";
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    path += `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  path += "Z";

  return (
    <motion.div
      whileHover={{ scale: 1.09, rotate: 6 }}
      whileTap={{ scale: 0.94 }}
      transition={SPRING_BOUNCY}
      className={`inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 112"
        className="w-full h-full drop-shadow-[0_8px_16px_rgba(18,20,23,0.22)]"
        aria-hidden="true"
      >
        {/* Ribbons */}
        <path
          d="M34 72 L24 106 L38 98 L45 108 L50 76 Z"
          fill={ribbonColor}
        />
        <path
          d="M66 72 L76 106 L62 98 L55 108 L50 76 Z"
          fill={ribbonColor}
        />
        {/* Subtle fold shadow */}
        <path d="M40 76 L50 76 L45 108 Z" fill="rgba(0,0,0,0.14)" />
        <path d="M60 76 L50 76 L55 108 Z" fill="rgba(0,0,0,0.14)" />

        {/* Rotating scalloped outer ring */}
        <motion.g
          style={{ transformOrigin: "50px 46px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          <path d={path} fill={outerColor} />
        </motion.g>

        {/* Inner vivid ring */}
        <circle cx="50" cy="46" r="30" fill={innerColor} />
        <circle cx="50" cy="46" r="24" fill={coreColor} />

        {/* Crisp center icon */}
        {icon === "thumb" && (
          <path
            d="M41 44 h4 v12 h-4 z M47 44 l4.5-8.5 c.8-1.5 3-1 3 .7 v5.8 h6.2 c1.6 0 2.7 1.5 2.3 3 l-1.8 8.2 c-.3 1.6-1.7 2.8-3.4 2.8 H47 z"
            fill="#0055FF"
          />
        )}
        {icon === "trophy" && (
          <g fill="#00AE38">
            <path d="M40 36 h20 v7 c0 5.5-4.5 10-10 10 s-10-4.5-10-10 z" />
            <rect x="47.5" y="52" width="5" height="6" />
            <rect x="42" y="57" width="16" height="3.5" rx="1.75" />
            <path
              d="M40 39 h-4 c0 5 2 7 4 7 M60 39 h4 c0 5-2 7-4 7"
              fill="none"
              stroke="#00AE38"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        )}
        {icon === "code" && (
          <g
            fill="none"
            stroke="#121417"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M43 40 l-6 6 6 6" />
            <path d="M57 40 l6 6 -6 6" />
            <path d="M52 38 l-4 16" />
          </g>
        )}
        {icon === "star" && (
          <path
            d="M50 32 l4.2 8.5 9.4 1.4-6.8 6.6 1.6 9.3-8.4-4.4-8.4 4.4 1.6-9.3-6.8-6.6 9.4-1.4z"
            fill="#FFB800"
          />
        )}
      </svg>
    </motion.div>
  );
}

export function SparkleIcon({ color = "#FFB800", size = 28, className = "" }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      animate={{ rotate: [0, 12, -8, 0], scale: [1, 1.08, 0.96, 1] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <path
        d="M16 2 C17.5 11.5 20.5 14.5 30 16 C20.5 17.5 17.5 20.5 16 30 C14.5 20.5 11.5 17.5 2 16 C11.5 14.5 14.5 11.5 16 2 Z"
        fill={color}
      />
    </motion.svg>
  );
}

export function BrandDots({ size = "md" }) {
  const dim = size === "sm" ? "w-2.5 h-2.5" : "w-3 h-3";
  return (
    <span className="inline-grid grid-cols-2 gap-1" aria-hidden="true">
      <span className={`${dim} rounded-full bg-cobalt`} />
      <span className={`${dim} rounded-full bg-marigold`} />
      <span className={`${dim} rounded-full bg-park`} />
      <span className={`${dim} rounded-full bg-tangerine`} />
    </span>
  );
}
