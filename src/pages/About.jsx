import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  MotionConfig,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Eye,
  Globe2,
  HeartHandshake,
  Layers3,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import SEO from "../components/SEO";

// ================= DATA =================

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We challenge conventional thinking, explore new possibilities and embrace technology to create better solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Excellence",
    description:
      "We pay attention to quality, reliability and performance in everything we design and develop.",
  },
  {
    icon: Target,
    title: "Purpose",
    description:
      "We focus on solving real problems and building technology that delivers meaningful value.",
  },
  {
    icon: Globe2,
    title: "Growth",
    description:
      "We build with the future in mind, creating solutions that can evolve alongside businesses and communities.",
  },
];

const expertise = [
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Purpose-built applications designed around business processes, operational needs and unique requirements.",
  },
  {
    icon: Globe2,
    title: "Web Development",
    description:
      "Modern websites and powerful web applications that create engaging digital experiences.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Intuitive mobile experiences that connect people, services and opportunities.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    description:
      "Intelligent systems and automated workflows that improve productivity and decision-making.",
  },
  {
    icon: Layers3,
    title: "SaaS & Platforms",
    description:
      "Scalable digital products and platforms designed to solve problems across different industries.",
  },
  {
    icon: Cloud,
    title: "Digital Transformation",
    description:
      "Technology-driven approaches that help organizations modernize and operate more effectively.",
  },
];

const products = [
  {
    name: "Fagis",
    category: "Organization Management",
    description:
      "A digital platform helping organizations manage membership, operations, events and engagement.",
    initials: "F",
    gradient: "from-blue-600 to-cyan-400",
  },
  {
    name: "Rhemax",
    category: "Social Networking",
    description:
      "A social platform focused on connecting people, building communities and sharing knowledge.",
    initials: "R",
    gradient: "from-violet-600 to-blue-500",
  },
  {
    name: "Trustmart",
    category: "Digital Commerce",
    description:
      "A multivendor marketplace connecting vendors and customers through digital commerce.",
    initials: "T",
    gradient: "from-emerald-500 to-cyan-400",
  },
  {
    name: "Fundraising Cup",
    category: "Fundraising & Social Impact",
    description:
      "A community platform bringing people together through fundraising and charitable giving.",
    initials: "FC",
    gradient: "from-orange-500 to-rose-500",
  },
];

const heroTiles = [
  { icon: Code2, label: "Software" },
  { icon: BrainCircuit, label: "Intelligence" },
  { icon: Layers3, label: "Platforms" },
  { icon: Rocket, label: "Innovation" },
];

// ================= MOTION HELPERS =================

const ease = [0.22, 1, 0.36, 1];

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
const darkFocusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b18]";

const grain = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const gridLines =
  "linear-gradient(to right, var(--grid) 1px, transparent 1px), linear-gradient(to bottom, var(--grid) 1px, transparent 1px)";

const edgeFade =
  "radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 100%)";

// ================= SHARED PIECES =================

/** Slow drifting blurred light. Only animates while it is near the viewport. */
function Orb({ className = "", drift = 40, duration = 18, delay = 0 }) {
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
              scale: [1, 1.15, 0.95, 1],
            }
      }
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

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
      className={`mb-5 flex items-center gap-3 ${
        centered ? "justify-center" : ""
      }`}
    >
      <span className={`h-px w-8 bg-gradient-to-r ${line}`} />
      <span
        className={`text-xs font-semibold uppercase tracking-[0.18em] ${
          dark ? "text-blue-300" : "text-blue-600"
        }`}
      >
        {children}
      </span>
      {centered && <span className={`h-px w-8 bg-gradient-to-l ${line}`} />}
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
      className="-mb-[0.12em] mr-[0.26em] inline-block overflow-hidden pb-[0.12em] align-bottom"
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
        className={`font-display mb-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl ${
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
 * Colours sit on the inner span and icon, not on the <Link>, so a global
 * `a { color: inherit }` can't override them.
 */
function TextLink({ to, children, dark = false }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-sm font-semibold ${
        dark ? darkFocusRing : focusRing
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
        size={18}
        className={`transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
          dark ? "text-cyan-300" : "text-blue-600"
        }`}
      />
    </Link>
  );
}

function IconTile({
  icon: Icon,
  size = "h-14 w-14",
  iconSize = 26,
  dark = false,
}) {
  return (
    <div
      className={`relative ${size} flex items-center justify-center overflow-hidden rounded-2xl transition-colors duration-500 group-hover:text-white ${
        dark
          ? "bg-blue-500/15 text-blue-300"
          : "bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-600"
      }`}
    >
      <span className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <Icon size={iconSize} strokeWidth={1.8} className="relative" />
    </div>
  );
}

/** Card with a cursor-following spotlight and a gradient edge on hover. */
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
      className={`group relative rounded-2xl p-px ${ring} ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-400 to-indigo-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div
        className={`relative h-full overflow-hidden rounded-[15px] ${surface}`}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />
        <div className={`relative flex h-full flex-col ${inner}`}>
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

/** Grid + grain overlay for dark sections. */
function GridGrain({ gridColor = "rgba(148,163,184,0.07)" }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          "--grid": gridColor,
          backgroundImage: gridLines,
          backgroundSize: "56px 56px",
          maskImage: edgeFade,
          WebkitMaskImage: edgeFade,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: grain }}
      />
    </>
  );
}

// ================= HERO =================

function HeroBackground({ mx, my, parallaxY }) {
  const reduce = useReducedMotion();

  const glow = useMotionTemplate`radial-gradient(560px circle at ${mx}px ${my}px, rgba(56,189,248,0.16), transparent 65%)`;
  const gridReveal = useMotionTemplate`radial-gradient(360px circle at ${mx}px ${my}px, #000, transparent 70%)`;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <motion.div style={{ y: parallaxY }} className="absolute inset-0">
        <motion.div
          className="absolute -left-32 -top-40 h-[560px] w-[560px] rounded-full bg-blue-600/45 mix-blend-screen blur-[130px]"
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
          className="absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-cyan-400/30 mix-blend-screen blur-[130px]"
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
          className="absolute -bottom-48 left-1/3 h-[560px] w-[560px] rounded-full bg-indigo-500/40 mix-blend-screen blur-[140px]"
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
        className="absolute -top-[10%] left-1/2 h-[75%] w-[1100px] -translate-x-1/2 bg-[conic-gradient(from_180deg_at_50%_0%,transparent_36%,rgba(56,189,248,0.28)_50%,transparent_64%)] blur-2xl"
        animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Faint grid */}
      <div
        className="absolute inset-0"
        style={{
          "--grid": "rgba(148,163,184,0.09)",
          backgroundImage: gridLines,
          backgroundSize: "56px 56px",
          maskImage: edgeFade,
          WebkitMaskImage: edgeFade,
        }}
      />

      {/* Brighter grid revealed near the cursor */}
      {!reduce && (
        <motion.div
          className="absolute inset-0"
          style={{
            "--grid": "rgba(34,211,238,0.35)",
            backgroundImage: gridLines,
            backgroundSize: "56px 56px",
            maskImage: gridReveal,
            WebkitMaskImage: gridReveal,
          }}
        />
      )}

      {!reduce && (
        <motion.div className="absolute inset-0" style={{ background: glow }} />
      )}

      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{ backgroundImage: grain }}
      />

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
    </div>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);

  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const mx = useSpring(rawX, { stiffness: 110, damping: 28, mass: 0.5 });
  const my = useSpring(rawY, { stiffness: 110, damping: 28, mass: 0.5 });

  useEffect(() => {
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
      className="relative isolate overflow-hidden bg-[#060b18] px-5 pb-20 pt-24 text-white sm:pb-28 sm:pt-28 lg:pb-32 lg:pt-32"
    >
      <HeroBackground mx={mx} my={my} parallaxY={reduce ? 0 : bgY} />

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <div className="relative inline-flex overflow-hidden rounded-full bg-white/10 p-px">
            <motion.span
              aria-hidden="true"
              className="absolute inset-[-200%] bg-[conic-gradient(from_0deg,transparent_0_70%,#22d3ee_86%,transparent_100%)]"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
            <span className="relative inline-flex items-center gap-2 rounded-full bg-[#0a1226] px-4 py-1.5">
              <Sparkles size={14} className="text-cyan-300" />
              <span className="text-xs font-semibold tracking-wide text-slate-200">
                Discover Kingware Technologies
              </span>
            </span>
          </div>
        </motion.div>

        <h1 className="font-display mb-7 text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
          <RiseWords text="We Build Technology That" />
          <RiseWords
            text="Moves Ideas Forward."
            delay={0.25 + 4 * 0.07}
            gradient
            dark
          />
        </h1>

        <motion.p
          variants={fadeUp}
          custom={5}
          initial="hidden"
          animate="visible"
          className="mx-auto mb-10 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg"
        >
          We are a technology company creating innovative software, digital
          platforms and intelligent solutions that help businesses,
          organizations and communities move forward.
        </motion.p>

        <motion.div
          variants={fadeUp}
          custom={6}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <Magnetic>
            <Link
              to="/contact"
              className={`group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_auto] px-8 py-4 text-sm font-semibold shadow-lg shadow-blue-600/40 transition-[background-position,box-shadow] duration-700 hover:bg-right hover:shadow-xl hover:shadow-cyan-500/40 ${darkFocusRing}`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-1/3 w-1/3 -translate-x-full -skew-x-12 bg-white/30 blur-md transition-transform duration-1000 ease-out group-hover:translate-x-[420%]"
              />
              <span className="relative text-white">Let's Work Together</span>
              <ArrowUpRight
                size={18}
                className="relative text-white transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Magnetic>

          <Magnetic>
            <Link
              to="/services"
              className={`group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold backdrop-blur transition-all duration-300 hover:border-cyan-300/60 hover:bg-white/10 ${darkFocusRing}`}
            >
              <span className="text-white">Explore Our Services</span>
              <ArrowRight
                size={17}
                className="text-white transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Magnetic>
        </motion.div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {heroTiles.map((tile, i) => {
            const Icon = tile.icon;

            return (
              <SpotlightCard
                key={tile.label}
                variants={fadeUp}
                custom={8 + i}
                initial="hidden"
                animate="visible"
                surface="bg-[#0b1430]/85 backdrop-blur-xl"
                ring="bg-white/10"
                glow="rgba(56,189,248,0.2)"
                inner="items-center justify-center px-4 py-6 text-center"
              >
                <Icon size={25} className="mb-3 text-cyan-300" />
                <p className="text-sm font-semibold text-slate-100">
                  {tile.label}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

// ================= SECTION PIECES =================

/** Visual identity panel with slowly counter-rotating rings. */
function IdentityPanel() {
  const reduce = useReducedMotion();

  return (
    <div className="relative">
      <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0d1b38] via-[#153d73] to-[#087e9c] p-8 sm:min-h-[480px] sm:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.2),transparent_30%),radial-gradient(circle_at_80%_80%,rgba(34,211,238,0.25),transparent_35%)]" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            "--grid": "rgba(255,255,255,0.1)",
            backgroundImage: gridLines,
            backgroundSize: "45px 45px",
          }}
        />

        <motion.div
          aria-hidden="true"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute h-72 w-72 rounded-full border border-white/20 sm:h-96 sm:w-96"
        />
        <motion.div
          aria-hidden="true"
          animate={reduce ? undefined : { rotate: -360 }}
          transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
          className="absolute h-52 w-52 rounded-full border border-cyan-300/30 sm:h-72 sm:w-72"
        />

        <div className="relative text-center text-white">
          <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-[30px] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl sm:h-28 sm:w-28">
            <Sparkles size={48} className="text-cyan-300" />
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
            Kingware Technologies
          </p>

          <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
            Ideas Into
            <br />
            <span className="text-cyan-300">Innovation.</span>
          </h3>

          <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-blue-100/75">
            Creating digital solutions that make a difference.
          </p>
        </div>
      </div>

      <motion.div
        {...reveal}
        custom={4}
        className="absolute -bottom-5 -left-3 sm:-left-7"
      >
        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white">
            <Zap size={22} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">
              Built with Purpose
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Focused on meaningful solutions
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Expertise bento: first and last cards are featured (dark, two columns wide),
 * the rest stay light.
 */
function ExpertiseCard({ item, index, featured = false }) {
  const Icon = item.icon;

  return (
    <SpotlightCard
      {...reveal}
      custom={index % 4}
      surface={
        featured ? "bg-gradient-to-br from-[#0b1430] to-[#14123a]" : "bg-white"
      }
      ring={featured ? "bg-white/10" : "bg-slate-200/80"}
      glow={featured ? "rgba(96,165,250,0.2)" : "rgba(37,99,235,0.13)"}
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
        <IconTile icon={item.icon} dark={featured} />
      </div>

      <h3
        className={`font-display relative mb-3 font-bold ${
          featured ? "text-2xl text-white" : "text-xl text-slate-900"
        }`}
      >
        {item.title}
      </h3>

      <p
        className={`relative leading-7 ${
          featured
            ? "max-w-md text-base text-slate-300"
            : "text-sm text-slate-500"
        }`}
      >
        {item.description}
      </p>
    </SpotlightCard>
  );
}

function ProductCard({ product, index }) {
  return (
    <SpotlightCard
      {...reveal}
      custom={index}
      surface="bg-[#0f1a31]"
      ring="bg-white/10"
      glow="rgba(96,165,250,0.2)"
      inner="p-6"
      className="h-full"
    >
      <div
        className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${product.gradient} text-xl font-bold shadow-lg`}
      >
        <span className="text-white">{product.initials}</span>
      </div>

      <span className="text-xs font-semibold tracking-wide text-cyan-300">
        {product.category}
      </span>

      <h3 className="font-display mb-3 mt-2 text-2xl font-bold text-white">
        {product.name}
      </h3>

      <p className="mb-6 text-sm leading-7 text-slate-400">
        {product.description}
      </p>

      <div className="mt-auto">
        <TextLink to="/products" dark>
          Explore product
        </TextLink>
      </div>
    </SpotlightCard>
  );
}

// ================= PAGE =================

export default function About() {
  const reduce = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <SEO
        title="About Us"
        description="Discover Kingware Technologies, a technology company focused on building innovative software, digital platforms and intelligent solutions. Learn about our mission, vision, values and expertise."
        path="/about"
      />

      <main className="overflow-hidden text-slate-900 antialiased">
        {/* ================= HERO ================= */}

        <Hero />

        {/* ================= WHO WE ARE ================= */}

        <section className="relative bg-white py-24 lg:py-32">
          <Orb
            className="-left-48 top-20 h-[450px] w-[450px] bg-cyan-100/60"
            duration={22}
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
            <div>
              <SectionHeading
                eyebrow="Who We Are"
                title="Technology Should Create"
                accent="Real Possibilities."
                description="Kingware Technologies is focused on designing, developing and delivering digital solutions that address real-world challenges."
              />

              <motion.p
                {...reveal}
                custom={3}
                className="mb-8 mt-5 max-w-xl leading-8 text-slate-500"
              >
                We bring together software development, creative thinking and
                emerging technologies to turn ideas into practical digital
                experiences. From business applications to independent digital
                products, our goal is to make technology useful, accessible and
                valuable.
              </motion.p>

              <ul className="space-y-4">
                {[
                  "Technology built around real needs.",
                  "Solutions designed with quality in mind.",
                  "Digital products created for meaningful impact.",
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    {...reveal}
                    custom={4 + i}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-cyan-500"
                    />
                    <span className="text-sm font-medium text-slate-700">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease }}
            >
              <IdentityPanel />
            </motion.div>
          </div>
        </section>

        {/* ================= MISSION & VISION ================= */}

        <section className="relative overflow-hidden border-y border-slate-100 bg-gradient-to-b from-slate-50 to-white py-24 lg:py-28">
          <Orb
            className="-top-20 right-0 h-[420px] w-[420px] bg-blue-100/60"
            duration={20}
          />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              centered
              className="mb-14"
              eyebrow="Our Direction"
              title="Driven by Purpose."
              accent="Guided by Vision."
              description="Our mission and vision define the direction behind everything we create."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
              <SpotlightCard
                {...reveal}
                className="h-full shadow-sm"
                inner="p-8 sm:p-10"
              >
                <div className="relative">
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white shadow-lg shadow-blue-500/20">
                    <Target size={27} />
                  </div>

                  <Eyebrow>Our Mission</Eyebrow>

                  <h3 className="font-display mb-5 text-2xl font-bold text-slate-950 sm:text-3xl">
                    Making Technology Work for Everyone.
                  </h3>

                  <p className="leading-8 text-slate-500">
                    To design and deliver innovative, reliable and accessible
                    digital solutions that solve problems, empower businesses
                    and create meaningful value for people and organizations.
                  </p>
                </div>
              </SpotlightCard>

              <SpotlightCard
                {...reveal}
                custom={1}
                surface="bg-[#0e1b36]"
                ring="bg-white/10"
                glow="rgba(96,165,250,0.2)"
                className="h-full shadow-xl shadow-blue-900/10"
                inner="p-8 sm:p-10"
              >
                <div className="relative">
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-cyan-300">
                    <Eye size={27} />
                  </div>

                  <Eyebrow dark>Our Vision</Eyebrow>

                  <h3 className="font-display mb-5 text-2xl font-bold text-white sm:text-3xl">
                    Shaping a More Connected Digital Future.
                  </h3>

                  <p className="leading-8 text-slate-300">
                    To become a globally recognized technology company, building
                    impactful digital products and solutions that expand
                    possibilities and contribute to a more connected world.
                  </p>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* ================= VALUES ================= */}

        <section className="bg-white py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              className="mb-14"
              eyebrow="What We Believe"
              title="The Principles Behind"
              accent="Our Work."
              description="Our values influence how we approach challenges, build solutions and create lasting relationships."
            />

            {/* Alternate cards sit lower on large screens so the row isn't flat */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:pb-8">
              {values.map((item, index) => (
                <div
                  key={item.title}
                  className={`h-full ${index % 2 === 1 ? "lg:translate-y-8" : ""}`}
                >
                  <SpotlightCard
                    {...reveal}
                    custom={index}
                    className="h-full shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-blue-100/70"
                    inner="p-7"
                  >
                    <div className="mb-6">
                      <IconTile icon={item.icon} />
                    </div>

                    <h3 className="font-display mb-3 text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= EXPERTISE ================= */}

        <section className="relative overflow-hidden border-y border-slate-100 bg-gradient-to-b from-slate-50 to-white py-24 lg:py-32">
          <Orb
            className="-top-20 right-0 h-[450px] w-[450px] bg-cyan-100/60"
            duration={22}
          />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              className="mb-14"
              eyebrow="Our Expertise"
              title="Building Across the"
              accent="Digital Landscape."
              description="We combine technology, creativity and practical thinking to develop digital solutions for different needs and opportunities."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {expertise.map((item, index) => (
                <ExpertiseCard
                  key={item.title}
                  item={item}
                  index={index}
                  featured={index === 0 || index === expertise.length - 1}
                />
              ))}
            </div>

            <div className="mt-14 text-center">
              <Magnetic>
                <Link
                  to="/services"
                  className={`group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0b1424] via-[#16264a] to-[#0b1424] bg-[length:200%_auto] px-8 py-4 text-sm font-semibold shadow-lg shadow-slate-900/20 transition-[background-position] duration-700 hover:bg-right ${focusRing}`}
                >
                  <span className="text-white">Explore Our Services</span>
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

        <section className="relative overflow-hidden bg-gradient-to-br from-[#0b1424] via-[#0e1b36] to-[#14123a] py-24 text-white lg:py-32">
          <Orb
            className="-right-40 -top-40 h-[480px] w-[480px] bg-blue-600/30"
            duration={18}
          />
          <Orb
            className="-bottom-40 -left-40 h-[420px] w-[420px] bg-cyan-500/20"
            duration={22}
            delay={3}
          />
          <GridGrain />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <SectionHeading
                dark
                eyebrow="Our Products"
                title="Turning Ideas Into"
                accent="Digital Products."
                description="Beyond client solutions, we develop our own products and platforms designed to address real needs and create opportunities."
              />

              <motion.div {...reveal} custom={3}>
                <TextLink to="/products" dark>
                  Explore all products
                </TextLink>
              </motion.div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product, index) => (
                <ProductCard
                  key={product.name}
                  product={product}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}

        <section className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <motion.div
              {...reveal}
              className="relative overflow-hidden rounded-[32px] px-7 py-16 text-center text-white shadow-2xl shadow-blue-900/25 md:px-16 md:py-24"
            >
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
              <GridGrain gridColor="rgba(255,255,255,0.08)" />

              <Orb
                className="-right-20 -top-32 h-80 w-80 bg-cyan-400/30"
                duration={14}
              />
              <Orb
                className="-bottom-40 -left-20 h-80 w-80 bg-indigo-400/30"
                duration={17}
                delay={2}
              />

              <div className="relative mx-auto max-w-3xl">
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur">
                  <HeartHandshake size={15} className="text-cyan-300" />
                  <span className="text-xs font-semibold tracking-wide">
                    Let's Build Together
                  </span>
                </div>

                <h2 className="font-display mb-7 text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
                  The Future Starts With{" "}
                  <span className="bg-gradient-to-r from-cyan-200 via-white to-cyan-200 bg-clip-text text-transparent">
                    an Idea.
                  </span>
                </h2>

                <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-blue-100">
                  Have a vision, a challenge or an opportunity you'd like to
                  explore? Let's turn it into something meaningful with
                  technology.
                </p>

                <Magnetic>
                  <Link
                    to="/contact"
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-semibold shadow-xl shadow-blue-950/30 transition-shadow duration-300 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-800"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 -left-1/3 w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-blue-200/70 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[450%]"
                    />
                    <span className="relative text-blue-700">
                      Start a Conversation
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="relative text-blue-700 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
