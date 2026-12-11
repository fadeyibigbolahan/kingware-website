import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Smartphone,
  BrainCircuit,
  Cloud,
  Lightbulb,
  Layers3,
  Sparkles,
  Rocket,
  Target,
  Search,
  PenTool,
  MonitorSmartphone,
  ShieldCheck,
  Database,
  Globe2,
} from "lucide-react";

import smoothbg from "../assets/smoothbg.png";
import SEO from "../components/SEO";

// ================= DATA =================

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Purpose-built software designed around your business needs, workflows and long-term goals.",
  },
  {
    icon: MonitorSmartphone,
    title: "Web Development",
    description:
      "Modern websites and powerful web applications that deliver exceptional digital experiences.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Intuitive Android and iOS applications that bring your ideas closer to your customers.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Intelligent Automation",
    description:
      "Smarter workflows and AI-powered solutions that improve efficiency and unlock new possibilities.",
  },
  {
    icon: Layers3,
    title: "SaaS & Digital Platforms",
    description:
      "Scalable software platforms designed to serve users, solve industry problems and create value.",
  },
  {
    icon: Cloud,
    title: "Digital Transformation",
    description:
      "Technology strategies that help organizations modernize operations and embrace digital growth.",
  },
];

const products = [
  {
    name: "Fagis",
    category: "Organization Management",
    description:
      "Empowering organizations with smarter membership management, operations and engagement.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Rhemax",
    category: "Social Networking",
    description:
      "Connecting people, building communities and making knowledge more accessible.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Trustmart",
    category: "Digital Commerce",
    description:
      "Connecting vendors and customers through a convenient online marketplace.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Fundraising Cup",
    category: "Fundraising & Social Impact",
    description:
      "Bringing communities together through charitable giving and fundraising.",
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=85",
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "Innovation Driven",
    description: "We explore better possibilities and embrace new ideas.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Focused",
    description: "We prioritize reliability, performance and excellence.",
  },
  {
    icon: Target,
    title: "Purpose Built",
    description: "We create solutions around real needs and challenges.",
  },
  {
    icon: Globe2,
    title: "Built to Scale",
    description: "We think beyond today and design for future growth.",
  },
];

const process = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description:
      "We understand your vision, challenges and objectives before defining the right solution.",
  },
  {
    number: "02",
    icon: PenTool,
    title: "Strategize",
    description:
      "We develop a clear roadmap, select the right technology and establish project priorities.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Build",
    description:
      "We design, develop and test your solution with attention to quality and performance.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch & Evolve",
    description:
      "We deploy, support and continuously improve your solution as your needs grow.",
  },
];

const heroServices = [
  {
    icon: BrainCircuit,
    title: "Custom Software",
    description: "Software built around your business.",
  },
  {
    icon: MonitorSmartphone,
    title: "Web Development",
    description: "Powerful websites and web applications.",
  },
  {
    icon: ShieldCheck,
    title: "AI & Automation",
    description: "Intelligent solutions for better workflows.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Digital experiences on Android and iOS.",
  },
  {
    icon: Database,
    title: "SaaS & Platforms",
    description: "Scalable platforms built for growth.",
  },
  {
    icon: Globe2,
    title: "Digital Innovation",
    description: "Technology that creates possibilities.",
  },
];

const rotatingWords = [
  "Technology.",
  "Software.",
  "Platforms.",
  "Intelligence.",
];

// ================= MOTION HELPERS =================

const ease = [0.22, 1, 0.36, 1];
const tiltSpring = { stiffness: 220, damping: 20, mass: 0.4 };

const fadeUp = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, delay: i * 0.09, ease },
  }),
};

const reveal = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-80px" },
  variants: fadeUp,
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// Focus ring tuned for dark backgrounds
const heroFocusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b18]";

const grain = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const gridLines =
  "linear-gradient(to right, var(--grid) 1px, transparent 1px), linear-gradient(to bottom, var(--grid) 1px, transparent 1px)";

const edgeFade =
  "radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 100%)";

// ================= SHARED PIECES =================

/** Slow drifting blurred light. Only animates while it is near the viewport. */
function Orb({ className = "", drift = 50, duration = 16, delay = 0 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "200px" });

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      animate={
        reduce || !inView
          ? undefined
          : {
              x: [0, drift, -drift * 0.6, 0],
              y: [0, -drift * 0.6, drift, 0],
              scale: [1, 1.18, 0.94, 1],
            }
      }
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/** Headline accent with a gradient that slowly flows through the text. */
function GradientText({ children, dark = false }) {
  const reduce = useReducedMotion();
  const stops = dark
    ? "#60a5fa, #22d3ee, #a78bfa, #60a5fa"
    : "#2563eb, #06b6d4, #6366f1, #2563eb";

  return (
    <motion.span
      className="bg-clip-text text-transparent"
      style={{
        backgroundImage: `linear-gradient(90deg, ${stops})`,
        backgroundSize: "200% auto",
      }}
      animate={
        reduce ? undefined : { backgroundPosition: ["0% 50%", "200% 50%"] }
      }
      transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
    >
      {children}
    </motion.span>
  );
}

function Eyebrow({ children, dark = false, centered = false }) {
  const line = dark ? "from-blue-400 to-cyan-300" : "from-blue-600 to-cyan-400";

  return (
    <div
      className={`flex items-center gap-3 mb-5 ${
        centered ? "justify-center" : ""
      }`}
    >
      <span className={`w-8 h-px bg-gradient-to-r ${line}`} />
      <span
        className={`uppercase tracking-[0.18em] text-xs font-semibold ${
          dark ? "text-blue-300" : "text-blue-600"
        }`}
      >
        {children}
      </span>
      {centered && <span className={`w-8 h-px bg-gradient-to-l ${line}`} />}
    </div>
  );
}

/**
 * Headline that rises word by word out of a mask. Runs on load by default,
 * or when scrolled into view with `inView`. `gradient` wraps each word in the
 * flowing gradient.
 */
function RiseWords({
  text,
  inView = false,
  delay = 0.25,
  gradient = false,
  dark = false,
}) {
  const trigger = inView
    ? { whileInView: { y: 0 }, viewport: { once: true, margin: "-80px" } }
    : { animate: { y: 0 } };

  return text.split(" ").map((word, i) => (
    <span
      key={`${word}-${i}`}
      className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] mr-[0.26em]"
    >
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        {...trigger}
        transition={{ duration: 0.9, delay: delay + i * 0.07, ease }}
      >
        {gradient ? <GradientText dark={dark}>{word}</GradientText> : word}
      </motion.span>
    </span>
  ));
}

/** Eyebrow + headline (plain part and gradient part) + description. */
function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  dark = false,
  centered = false,
  className = "",
}) {
  const titleWords = title.split(" ").length;

  return (
    <div
      className={`max-w-2xl ${centered ? "mx-auto text-center" : ""} ${className}`}
    >
      <motion.div {...reveal}>
        <Eyebrow dark={dark} centered={centered}>
          {eyebrow}
        </Eyebrow>
      </motion.div>

      <h2
        className={`font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-6 text-balance ${
          dark ? "text-white" : "text-slate-950"
        }`}
      >
        <RiseWords text={title} inView delay={0.05} />
        <RiseWords
          text={accent}
          inView
          delay={0.05 + titleWords * 0.07}
          gradient
          dark={dark}
        />
      </h2>

      {description && (
        <motion.p
          {...reveal}
          custom={2}
          className={`text-lg leading-8 ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

/**
 * Text link with an underline that draws in on hover.
 *
 * Note: colours are set on the inner span and icon, never on the <Link>
 * itself, so a global `a { color: inherit }` rule can't override them.
 */
function TextLink({ to, children, dark = false }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-sm font-semibold ${
        dark ? heroFocusRing : focusRing
      }`}
    >
      <span
        className={`bg-gradient-to-r bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px] ${
          dark
            ? "from-cyan-300 to-blue-400 text-cyan-300 group-hover:text-cyan-200"
            : "from-blue-600 to-cyan-500 text-blue-600 group-hover:text-blue-700"
        }`}
      >
        {children}
      </span>
      <ArrowUpRight
        size={19}
        className={`transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
          dark ? "text-cyan-300" : "text-blue-600"
        }`}
      />
    </Link>
  );
}

/** Icon tile that floods with gradient on hover of the parent `group`. */
function IconTile({
  icon: Icon,
  size = "w-14 h-14",
  iconSize = 26,
  dark = false,
}) {
  return (
    <div
      className={`relative ${size} rounded-2xl flex items-center justify-center overflow-hidden ${
        dark
          ? "bg-blue-500/15 text-blue-300"
          : "bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-600"
      } group-hover:text-white transition-colors duration-500`}
    >
      <span className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <Icon size={iconSize} strokeWidth={1.8} className="relative" />
    </div>
  );
}

/**
 * Card with a cursor-following spotlight and a gradient edge that
 * fades in on hover. Extra props (variants, initial, custom…) go to the
 * outer motion element so cards can join reveal animations.
 */
function SpotlightCard({
  children,
  className = "",
  surface = "bg-white",
  ring = "bg-slate-200/80",
  glow = "rgba(37, 99, 235, 0.13)",
  inner = "p-8",
  ...rest
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${x}px ${y}px, ${glow}, transparent 70%)`;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      whileHover={reduce ? undefined : { y: -5 }}
      className={`group relative p-px rounded-2xl ${ring} ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-400 to-indigo-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div
        className={`relative h-full rounded-[15px] overflow-hidden ${surface}`}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />
        <div className={`relative h-full flex flex-col ${inner}`}>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

/** Pulls its child slightly toward the cursor. */
function Magnetic({ children }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const move = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };

  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={move}
      onMouseLeave={leave}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-500"
    />
  );
}

/** Light strip between the hero and the page content. */
function Marquee() {
  const reduce = useReducedMotion();
  const row = [...services, ...services];
  const mask =
    "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)";

  return (
    <div
      className="relative overflow-hidden border-b border-slate-100 bg-white py-7"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
      aria-hidden="true"
    >
      <motion.div
        className="flex w-max whitespace-nowrap"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 pr-10 text-sm font-semibold text-slate-500"
          >
            {item.title}
            <Sparkles size={14} className="text-cyan-500" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ================= HERO PIECES =================

/**
 * Layers, back to front:
 * aurora blobs -> light beam -> faint grid -> grid that lights up under the
 * cursor -> cursor glow -> film grain.
 */
function HeroBackground({ mx, my, parallaxY }) {
  const reduce = useReducedMotion();

  const glow = useMotionTemplate`radial-gradient(560px circle at ${mx}px ${my}px, rgba(56,189,248,0.16), transparent 65%)`;
  const gridReveal = useMotionTemplate`radial-gradient(360px circle at ${mx}px ${my}px, #000, transparent 70%)`;

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      {/* Aurora */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0">
        <motion.div
          className="absolute -top-40 -left-32 h-[560px] w-[560px] rounded-full bg-blue-600/45 blur-[130px] mix-blend-screen"
          animate={
            reduce
              ? undefined
              : {
                  x: [0, 90, -40, 0],
                  y: [0, 60, 110, 0],
                  scale: [1, 1.2, 0.95, 1],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/4 -right-40 h-[520px] w-[520px] rounded-full bg-cyan-400/30 blur-[130px] mix-blend-screen"
          animate={
            reduce
              ? undefined
              : {
                  x: [0, -110, 30, 0],
                  y: [0, 80, -50, 0],
                  scale: [1, 0.92, 1.18, 1],
                }
          }
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute -bottom-48 left-1/3 h-[560px] w-[560px] rounded-full bg-indigo-500/40 blur-[140px] mix-blend-screen"
          animate={
            reduce
              ? undefined
              : {
                  x: [0, 120, -80, 0],
                  y: [0, -70, 30, 0],
                  scale: [1, 1.15, 1, 1],
                }
          }
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
        />
      </motion.div>

      {/* Light beam from the top */}
      <motion.div
        className="absolute left-1/2 -top-[10%] h-[75%] w-[1100px] -translate-x-1/2 blur-2xl bg-[conic-gradient(from_180deg_at_50%_0%,transparent_36%,rgba(56,189,248,0.28)_50%,transparent_64%)]"
        animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Faint grid, fading out toward the edges */}
      <div
        className="absolute inset-0 [--grid:rgba(148,163,184,0.09)]"
        style={{
          backgroundImage: gridLines,
          backgroundSize: "56px 56px",
          maskImage: edgeFade,
          WebkitMaskImage: edgeFade,
        }}
      />

      {/* Brighter grid revealed only near the cursor */}
      {!reduce && (
        <motion.div
          className="absolute inset-0 [--grid:rgba(34,211,238,0.35)]"
          style={{
            backgroundImage: gridLines,
            backgroundSize: "56px 56px",
            maskImage: gridReveal,
            WebkitMaskImage: gridReveal,
          }}
        />
      )}

      {/* Cursor glow */}
      {!reduce && (
        <motion.div className="absolute inset-0" style={{ background: glow }} />
      )}

      {/* Film grain */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{ backgroundImage: grain }}
      />

      {/* Bottom edge */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
    </div>
  );
}

/**
 * Cycles through words. All words share one grid cell, so the width never
 * changes and the headline never reflows.
 */
function RotatingWord() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const count = rotatingWords.length;

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setActive((v) => (v + 1) % count), 2800);
    return () => clearInterval(id);
  }, [reduce, count]);

  return (
    <span className="inline-grid overflow-hidden pb-[0.14em] -mb-[0.14em]">
      {rotatingWords.map((word, i) => {
        const isActive = i === active;
        const justLeft = i === (active - 1 + count) % count;

        return (
          <motion.span
            key={word}
            aria-hidden={!isActive}
            className="col-start-1 row-start-1 text-center"
            initial={false}
            animate={
              isActive
                ? { y: "0%", opacity: 1, filter: "blur(0px)" }
                : {
                    y: justLeft ? "-110%" : "110%",
                    opacity: 0,
                    filter: "blur(8px)",
                  }
            }
            transition={{ duration: 0.75, ease }}
          >
            <GradientText dark>{word}</GradientText>
          </motion.span>
        );
      })}
    </span>
  );
}

/** Badge with a light that travels around its border. */
function HeroBadge() {
  const reduce = useReducedMotion();

  return (
    <div className="relative inline-flex overflow-hidden rounded-full p-px bg-white/10">
      <motion.span
        aria-hidden="true"
        className="absolute inset-[-200%] bg-[conic-gradient(from_0deg,transparent_0_70%,#22d3ee_86%,transparent_100%)]"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />
      <span className="relative inline-flex items-center gap-2 rounded-full bg-[#0a1226] px-4 py-1.5">
        <Sparkles size={14} className="text-cyan-300" />
        <span className="text-xs font-semibold tracking-wide text-slate-200">
          Innovation · Software · Technology
        </span>
      </span>
    </div>
  );
}

/**
 * Glass card that tilts toward the cursor, with a gradient edge and a glow
 * that follows the pointer. Extra props (variants, custom, initial, animate…)
 * go to the outer element so the card can join the entrance sequence.
 */
function TiltCard({ children, className = "", inner = "p-6", ...rest }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), tiltSpring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-10, 10]), tiltSpring);

  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(260px circle at ${gx} ${gy}, rgba(56,189,248,0.22), transparent 65%)`;

  const move = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };

  const leave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div {...rest} style={{ perspective: 1000 }} className={className}>
      <motion.div
        onPointerMove={move}
        onPointerLeave={leave}
        style={
          reduce
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="group relative h-full rounded-2xl bg-white/10 p-px"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-300 to-indigo-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="relative h-full overflow-hidden rounded-[15px] bg-[#0b1430]/85 backdrop-blur-xl">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glow }}
          />
          <div className={`relative flex h-full flex-col ${inner}`}>
            {children}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function HeroServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <TiltCard
      variants={fadeUp}
      custom={index + 4}
      initial="hidden"
      animate="visible"
      inner="items-center justify-center text-center p-6 min-h-[168px] lg:min-h-[190px]"
    >
      <div
        style={{ transform: "translateZ(30px)" }}
        className="relative mb-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-blue-500/15 text-cyan-300 transition-colors duration-500 group-hover:text-white"
      >
        <span className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <Icon size={24} strokeWidth={1.8} className="relative" />
      </div>

      <h3
        style={{ transform: "translateZ(18px)" }}
        className="text-sm font-semibold text-white sm:text-base"
      >
        {service.title}
      </h3>

      <p className="mt-2 max-w-[190px] text-xs leading-5 text-slate-400">
        {service.description}
      </p>
    </TiltCard>
  );
}

function HeroFeatureCard() {
  const reduce = useReducedMotion();

  return (
    <TiltCard
      variants={fadeUp}
      custom={5}
      initial="hidden"
      animate="visible"
      inner=""
      className="sm:col-span-2"
    >
      <div className="relative h-full min-h-[250px] lg:min-h-[190px]">
        <motion.img
          src={smoothbg}
          alt="Abstract smooth technology-inspired visual"
          className="absolute inset-0 h-full w-full object-cover"
          animate={reduce ? undefined : { scale: [1.04, 1.14, 1.04] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#060b18]/70 via-blue-900/10 to-cyan-300/10" />

        {/* Light sweep that crosses the image every few seconds */}
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent blur-md"
            initial={{ left: "-40%" }}
            animate={{ left: "140%" }}
            transition={{
              duration: 2.2,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 5,
              delay: 2,
            }}
          />
        )}

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <motion.div
            animate={reduce ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(40px)" }}
            className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 shadow-lg backdrop-blur-md"
          >
            <div className="mb-1 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-200">
                Kingware Technologies
              </span>
            </div>
            <p className="text-sm font-semibold text-white sm:text-base">
              Ideas Into Innovation.
            </p>
          </motion.div>

          <motion.div
            animate={reduce ? undefined : { rotate: [0, 12, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(50px)" }}
            className="hidden h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan-200 shadow-lg backdrop-blur-md sm:flex"
          >
            <Sparkles size={22} />
          </motion.div>
        </div>
      </div>
    </TiltCard>
  );
}

// ================= HERO =================

function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [firstService, secondService, ...otherServices] = heroServices;

  // Pointer position inside the hero, smoothed. Drives the background glow.
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const mx = useSpring(rawX, { stiffness: 110, damping: 28, mass: 0.5 });
  const my = useSpring(rawY, { stiffness: 110, damping: 28, mass: 0.5 });

  useEffect(() => {
    // Start the glow near the headline so the grid effect is visible before any movement.
    const el = sectionRef.current;
    if (!el) return;
    rawX.set(el.offsetWidth * 0.5);
    rawY.set(el.offsetHeight * 0.3);
  }, [rawX, rawY]);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set(e.clientX - r.left);
    rawY.set(e.clientY - r.top);
  };

  // As the hero scrolls away: background drifts slower, content lifts and fades.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      onPointerMove={reduce ? undefined : handleMove}
      className="relative isolate overflow-hidden bg-[#060b18] px-4 pb-20 pt-16 text-white sm:px-6 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      <HeroBackground mx={mx} my={my} parallaxY={reduce ? 0 : bgY} />

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-[1280px]"
      >
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
          <motion.div
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate="visible"
            className="mb-8"
          >
            <HeroBadge />
          </motion.div>

          <h1 className="font-display mb-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[64px]">
            <span className="block">
              <RiseWords text="Building the Future Through" />
            </span>
            <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.8, ease }}
              >
                <RotatingWord />
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={fadeUp}
            custom={5}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-2xl text-base leading-8 text-slate-300 md:text-lg"
          >
            We transform ambitious ideas into powerful digital experiences.
            Discover innovative software, intelligent solutions and technology
            designed to move businesses forward.
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <HeroServiceCard service={firstService} index={0} />
          <HeroFeatureCard />
          <HeroServiceCard service={secondService} index={1} />
          {otherServices.map((service, i) => (
            <HeroServiceCard
              key={service.title}
              service={service}
              index={i + 2}
            />
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          custom={11}
          initial="hidden"
          animate="visible"
          className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <Magnetic>
            <Link
              to="/contact"
              className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_auto] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/40 transition-[background-position,box-shadow] duration-700 hover:bg-right hover:shadow-xl hover:shadow-cyan-500/40 ${heroFocusRing}`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 -translate-x-full bg-white/30 blur-md transition-transform duration-1000 ease-out group-hover:translate-x-[420%]"
              />
              <span className="relative text-white">Let's Build Together</span>
              <ArrowUpRight
                size={18}
                className="relative text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Magnetic>

          <Magnetic>
            <Link
              to="/products"
              className={`group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:border-cyan-300/60 hover:bg-white/10 ${heroFocusRing}`}
            >
              <span className="text-white">Explore Products</span>
              <ArrowRight
                size={17}
                className="text-white transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ================= SECTION PIECES =================

/**
 * Services bento: featured cards use the dark surface from the hero and span
 * two columns, the rest stay light.
 */
function ServiceCard({ service, index, featured = false }) {
  const Icon = service.icon;

  return (
    <SpotlightCard
      {...reveal}
      custom={index % 4}
      surface={
        featured ? "bg-gradient-to-br from-[#0b1430] to-[#14123a]" : "bg-white"
      }
      ring={featured ? "bg-white/10" : "bg-slate-200/80"}
      glow={featured ? "rgba(96, 165, 250, 0.2)" : "rgba(37, 99, 235, 0.13)"}
      inner={featured ? "p-8 lg:p-10" : "p-8"}
      className={`${
        featured ? "sm:col-span-2" : ""
      } shadow-sm transition-shadow duration-500 hover:shadow-2xl ${
        featured ? "hover:shadow-blue-900/30" : "hover:shadow-blue-200/50"
      }`}
    >
      {featured && (
        <Icon
          aria-hidden="true"
          size={190}
          strokeWidth={1}
          className="pointer-events-none absolute -bottom-8 -right-6 text-white/[0.05]"
        />
      )}

      <div className="relative mb-7">
        <IconTile icon={service.icon} dark={featured} />
      </div>

      <h3
        className={`relative font-bold font-display mb-3 ${
          featured ? "text-2xl text-white" : "text-xl text-slate-900"
        }`}
      >
        {service.title}
      </h3>

      <p
        className={`relative mb-8 leading-7 ${
          featured
            ? "max-w-md text-base text-slate-300"
            : "text-sm text-slate-500"
        }`}
      >
        {service.description}
      </p>

      <Link
        to="/services"
        className={`relative mt-auto inline-flex items-center gap-1.5 self-start rounded-sm text-sm font-semibold ${
          featured
            ? `text-cyan-300 hover:text-cyan-200 ${heroFocusRing}`
            : `text-blue-600 hover:text-blue-700 ${focusRing}`
        }`}
      >
        <span className={featured ? "text-cyan-300" : "text-blue-600"}>
          Learn more
        </span>
        <ArrowUpRight
          size={16}
          className={`transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            featured ? "text-cyan-300" : "text-blue-600"
          }`}
        />
      </Link>
    </SpotlightCard>
  );
}

/**
 * Product picker: names on one side, a large preview on the other. Hover,
 * focus or tap a name to switch. Images crossfade, text slides.
 */
function ProductShowcase() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const current = products[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
      {/* Picker */}
      <div
        role="tablist"
        aria-label="Kingware products"
        className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {products.map((product, i) => {
          const isActive = i === active;

          return (
            <button
              key={product.name}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`relative shrink-0 snap-start rounded-2xl border text-left transition-colors duration-300 lg:flex-1 ${
                isActive
                  ? "border-transparent"
                  : "border-slate-200 bg-white hover:border-blue-300"
              } ${focusRing}`}
            >
              {isActive && (
                <motion.span
                  layoutId="product-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0b1430] to-[#14123a] shadow-xl shadow-blue-900/20"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}

              <span className="relative flex min-w-[200px] items-center justify-between gap-4 p-5 lg:min-w-0 lg:p-6">
                <span>
                  <span
                    className={`block text-xs font-semibold transition-colors duration-300 ${
                      isActive ? "text-cyan-300" : "text-slate-400"
                    }`}
                  >
                    {product.category}
                  </span>
                  <span
                    className={`mt-1 block font-display text-2xl font-bold transition-colors duration-300 ${
                      isActive ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {product.name}
                  </span>
                </span>

                <ArrowUpRight
                  size={22}
                  aria-hidden="true"
                  className={`hidden shrink-0 transition-all duration-300 lg:block ${
                    isActive
                      ? "translate-x-0 text-cyan-300 opacity-100"
                      : "-translate-x-2 text-slate-400 opacity-0"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Preview */}
      <div className="relative min-h-[420px] overflow-hidden rounded-[28px] bg-[#0b1430] shadow-2xl shadow-blue-900/20 lg:min-h-[480px]">
        {products.map((product, i) => (
          <motion.img
            key={product.name}
            src={product.image}
            alt={i === active ? `${product.name} product preview` : ""}
            aria-hidden={i !== active}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            initial={false}
            animate={{
              opacity: i === active ? 1 : 0,
              scale: reduce ? 1 : i === active ? 1 : 1.08,
            }}
            transition={{ duration: 0.9, ease }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-[#060b18]/50 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease }}
            >
              <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                {current.category}
              </span>

              <h3 className="font-display mb-3 mt-4 text-3xl font-bold text-white sm:text-4xl">
                {current.name}
              </h3>

              <p className="mb-6 max-w-md leading-7 text-slate-300">
                {current.description}
              </p>

              <TextLink to="/products" dark>
                Discover {current.name}
              </TextLink>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ================= COMPONENT =================

export default function Home() {
  const reduce = useReducedMotion();

  // Parallax for the intro image
  const introRef = useRef(null);
  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ["start end", "end start"],
  });
  const introY = useTransform(introProgress, [0, 1], ["-9%", "9%"]);

  return (
    <MotionConfig reducedMotion="user">
      <SEO
        title="Home"
        description="Kingware Technologies is a software development company building innovative custom software, websites, mobile applications, SaaS platforms and intelligent digital solutions for businesses."
        path="/"
      />

      <ScrollProgress />

      <main className="overflow-hidden text-slate-900 antialiased">
        {/* ================= HERO ================= */}

        <Hero />

        <Marquee />

        {/* ================= INTRODUCTION ================= */}

        <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
          <Orb
            className="top-10 -left-40 w-[420px] h-[420px] bg-cyan-100/70"
            duration={22}
          />

          <div
            ref={introRef}
            className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center"
          >
            <div>
              <SectionHeading
                eyebrow="Who We Are"
                title="Technology That"
                accent="Creates Possibilities."
                description="Kingware Technologies is a technology company focused on designing, developing and delivering innovative digital solutions."
              />

              <motion.p
                {...reveal}
                custom={3}
                className="text-slate-600 leading-8 mt-5 mb-9 max-w-xl"
              >
                From custom software and mobile applications to intelligent
                digital platforms, we turn ambitious ideas into practical
                technology that solves problems and creates opportunities.
              </motion.p>

              <motion.div {...reveal} custom={4}>
                <TextLink to="/about">Discover Kingware</TextLink>
              </motion.div>
            </div>

            <div className="relative">
              {/* Soft glow behind the image (a shadow would be clipped by the reveal) */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-blue-500/20 to-cyan-300/20 blur-2xl"
              />

              <motion.div
                initial={
                  reduce ? false : { clipPath: "inset(0 0 100% 0 round 28px)" }
                }
                whileInView={{ clipPath: "inset(0 0 0% 0 round 28px)" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.1, ease }}
                className="relative overflow-hidden rounded-[28px] h-[360px] sm:h-[460px]"
              >
                <motion.img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85"
                  alt="Technology team collaborating"
                  loading="lazy"
                  decoding="async"
                  style={reduce ? undefined : { y: introY, scale: 1.2 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 via-transparent to-cyan-300/10" />
              </motion.div>

              <motion.div
                {...reveal}
                custom={5}
                className="absolute -bottom-8 left-4 sm:-left-8 max-w-[250px]"
              >
                <motion.div
                  animate={reduce ? undefined : { y: [0, -8, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="rounded-2xl p-6 sm:p-7 text-white shadow-2xl shadow-slate-900/30 border border-white/10 bg-gradient-to-br from-[#12203a] to-[#0b1424]"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white flex items-center justify-center mb-4">
                    <Sparkles size={20} />
                  </div>

                  <p className="font-bold text-xl font-display leading-snug">
                    Innovation with Purpose.
                  </p>

                  <p className="text-slate-400 text-sm mt-2 leading-6">
                    Creating solutions that make a meaningful difference.
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= SERVICES ================= */}

        <section className="relative py-24 lg:py-28 bg-gradient-to-b from-slate-50 to-white border-y border-slate-100 overflow-hidden">
          <Orb
            className="-top-20 right-0 w-[460px] h-[460px] bg-blue-100/70"
            duration={20}
          />

          <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
            <SectionHeading
              className="mb-14"
              eyebrow="What We Do"
              title="Technology Solutions"
              accent="Designed for Progress."
              description="We combine technical expertise, creative thinking and innovation to develop solutions that help businesses achieve more."
            />

            {/* Bento: first and last cards are featured and span two columns */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {services.map((service, index) => (
                <ServiceCard
                  key={service.title}
                  service={service}
                  index={index}
                  featured={index === 0 || index === services.length - 1}
                />
              ))}
            </div>

            <div className="text-center mt-14">
              <Magnetic>
                <Link
                  to="/services"
                  className={`group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0b1424] via-[#16264a] to-[#0b1424] bg-[length:200%_auto] hover:bg-right px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition-[background-position] duration-700 ${focusRing}`}
                >
                  <span className="text-white">Explore All Services</span>
                  <ArrowRight
                    size={17}
                    className="text-white transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </Magnetic>
            </div>
          </div>
        </section>

        {/* ================= PRODUCTS ================= */}

        <section className="py-24 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between md:items-end gap-7 mb-14">
              <SectionHeading
                eyebrow="Our Products"
                title="Innovation Beyond"
                accent="Client Solutions."
                description="We don't just build technology for others. We develop our own digital products and platforms designed to solve meaningful problems."
              />

              <motion.div {...reveal} custom={3}>
                <TextLink to="/products">View all products</TextLink>
              </motion.div>
            </div>

            <ProductShowcase />
          </div>
        </section>

        {/* ================= WHY KINGWARE ================= */}

        <section className="relative bg-gradient-to-br from-[#0b1424] via-[#0e1b36] to-[#14123a] text-white py-24 lg:py-32 overflow-hidden">
          <Orb
            className="-right-40 -top-40 w-[480px] h-[480px] bg-blue-600/30"
            duration={18}
          />
          <Orb
            className="-left-40 -bottom-40 w-[420px] h-[420px] bg-cyan-500/20"
            duration={22}
            delay={3}
          />
          <Orb
            className="top-1/2 left-1/2 w-[320px] h-[320px] bg-indigo-500/20"
            duration={26}
            delay={6}
          />

          {/* Same grid and grain language as the hero */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none [--grid:rgba(148,163,184,0.07)]"
            style={{
              backgroundImage: gridLines,
              backgroundSize: "56px 56px",
              maskImage: edgeFade,
              WebkitMaskImage: edgeFade,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay"
            style={{ backgroundImage: grain }}
          />

          <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div>
              <SectionHeading
                dark
                eyebrow="Why Kingware"
                title="We Think Beyond"
                accent="Technology."
                description="The right technology should create real value. We approach every project with a focus on innovation, quality and long-term impact."
              />

              <motion.div {...reveal} custom={3} className="mt-9">
                <Magnetic>
                  <Link
                    to="/about"
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 bg-[length:200%_auto] hover:bg-right px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-[background-position] duration-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1424]"
                  >
                    <span className="text-white">More About Us</span>
                    <ArrowUpRight
                      size={18}
                      className="text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </Magnetic>
              </motion.div>
            </div>

            {/* Second column sits lower so the grid isn't a flat 2x2 */}
            <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 sm:pb-8">
              {values.map((item, index) => (
                <div
                  key={item.title}
                  className={`h-full ${index % 2 === 1 ? "sm:translate-y-8" : ""}`}
                >
                  <SpotlightCard
                    {...reveal}
                    custom={index}
                    surface="bg-[#0f1a31]"
                    ring="bg-white/10"
                    glow="rgba(96, 165, 250, 0.2)"
                    inner="p-7"
                    className="h-full"
                  >
                    <div className="mb-6">
                      <IconTile
                        icon={item.icon}
                        size="w-11 h-11"
                        iconSize={22}
                        dark
                      />
                    </div>

                    <h3 className="font-bold text-lg mb-2 font-display">
                      {item.title}
                    </h3>

                    <p className="text-slate-400 text-sm leading-7">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PROCESS ================= */}

        <section className="relative py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
          <Orb
            className="top-0 left-1/2 w-[520px] h-[300px] bg-cyan-100/70"
            duration={24}
          />

          <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
            <SectionHeading
              centered
              className="mb-16"
              eyebrow="How We Work"
              title="From Ideas to"
              accent="Impact."
              description="A thoughtful approach to turning your vision into successful digital solutions."
            />

            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {process.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === process.length - 1;

                return (
                  <motion.li
                    key={step.number}
                    {...reveal}
                    custom={index}
                    className="group relative"
                  >
                    {/* Connector that draws itself */}
                    {!isLast && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{
                          duration: 0.9,
                          delay: 0.4 + index * 0.35,
                          ease,
                        }}
                        className="hidden lg:block absolute top-7 left-[4.5rem] right-[-2rem] h-px origin-left bg-gradient-to-r from-blue-500 via-cyan-300 to-transparent"
                      />
                    )}

                    <div className="relative w-14 h-14 mb-6">
                      {/* Pulse only on hover so four steps aren't pinging at once */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl bg-blue-500/40 opacity-0 group-hover:opacity-100 group-hover:animate-ping [animation-duration:2s] motion-reduce:animate-none"
                      />
                      <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-3">
                        <Icon size={25} strokeWidth={1.8} />
                      </div>
                    </div>

                    <span className="block text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2 tabular-nums">
                      {step.number}
                    </span>

                    <h3 className="text-xl font-bold font-display text-slate-950 mb-3">
                      {step.title}
                    </h3>

                    <p className="text-slate-500 text-sm leading-7 max-w-xs">
                      {step.description}
                    </p>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}

        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <motion.div
              {...reveal}
              className="relative overflow-hidden rounded-[32px] px-7 py-16 md:px-16 md:py-24 text-center text-white shadow-2xl shadow-blue-900/25"
            >
              {/* Flowing gradient background */}
              <motion.div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(120deg, #1d4ed8, #1e3a8a, #0e7490, #4338ca, #1d4ed8)",
                  backgroundSize: "300% 300%",
                }}
                animate={
                  reduce
                    ? undefined
                    : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
                }
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-[#0b1424]/40"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 [--grid:rgba(255,255,255,0.08)]"
                style={{
                  backgroundImage: gridLines,
                  backgroundSize: "56px 56px",
                  maskImage: edgeFade,
                  WebkitMaskImage: edgeFade,
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
                style={{ backgroundImage: grain }}
              />
              <Orb
                className="-top-32 -right-20 w-80 h-80 bg-cyan-400/30"
                duration={14}
              />
              <Orb
                className="-bottom-40 -left-20 w-80 h-80 bg-indigo-400/30"
                duration={17}
                delay={2}
              />

              <div className="relative max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur px-4 py-1.5 mb-8">
                  <Sparkles size={14} className="text-cyan-300" />
                  <span className="text-xs font-semibold tracking-wide">
                    Let's create what's next
                  </span>
                </div>

                <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.08] tracking-tight mb-7 text-balance">
                  Have an Idea? Let's Build Something{" "}
                  <span className="bg-gradient-to-r from-cyan-200 via-white to-cyan-200 bg-clip-text text-transparent">
                    Extraordinary.
                  </span>
                </h2>

                <p className="text-blue-100 text-lg leading-8 mb-10 max-w-2xl mx-auto">
                  Whether you're a startup with a bold idea, an established
                  business seeking transformation or an organization looking for
                  smarter solutions, we're ready to help.
                </p>

                <Magnetic>
                  <Link
                    to="/contact"
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-semibold text-blue-700 shadow-xl shadow-blue-950/30 transition-shadow duration-300 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-800"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-blue-200/70 to-transparent -translate-x-full transition-transform duration-1000 ease-out group-hover:translate-x-[450%]"
                    />
                    <span className="relative text-blue-700">
                      Start a Conversation
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="relative text-blue-700 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </Magnetic>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
