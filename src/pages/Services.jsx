import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useInView,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Smartphone,
  BrainCircuit,
  Cloud,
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
  CheckCircle2,
  Lightbulb,
  ShoppingCart,
  Building2,
  Workflow,
  RefreshCw,
  Zap,
  Settings2,
  Bot,
} from "lucide-react";

import smoothbg from "../assets/smoothbg.png";
import SEO from "../components/SEO";

// ================= DATA =================

const services = [
  {
    id: "software",
    number: "01",
    icon: Code2,
    title: "Custom Software Development",
    subtitle: "Software designed around your business.",
    description:
      "Every business has unique processes and challenges. We develop custom software solutions that align with your operations, simplify complex workflows and help your organization work more efficiently.",
    features: [
      "Business management systems",
      "Enterprise applications",
      "Customer and member management systems",
      "Workflow and process automation",
      "API development and system integration",
      "Database architecture and management",
    ],
    applications: [
      "Business operations",
      "Organization management",
      "Customer relationship management",
      "Internal business systems",
    ],
    gradient: "from-blue-600 to-cyan-400",
    glow: "rgba(59,130,246,0.2)",
  },
  {
    id: "web",
    number: "02",
    icon: MonitorSmartphone,
    title: "Web Development",
    subtitle: "Powerful digital experiences on the web.",
    description:
      "We design and develop modern websites and web applications that help businesses establish their digital presence, reach customers and deliver valuable online experiences.",
    features: [
      "Corporate and business websites",
      "E-commerce platforms",
      "Custom web applications",
      "Membership and subscription websites",
      "Content management systems",
      "Web application maintenance",
    ],
    applications: [
      "Business websites",
      "Online marketplaces",
      "Customer portals",
      "Membership platforms",
    ],
    gradient: "from-indigo-600 to-blue-400",
    glow: "rgba(99,102,241,0.2)",
  },
  {
    id: "mobile",
    number: "03",
    icon: Smartphone,
    title: "Mobile App Development",
    subtitle: "Ideas transformed into mobile experiences.",
    description:
      "We build intuitive mobile applications that bring products, services and communities closer to their users. Our focus is on usability, performance and experiences that work across mobile devices.",
    features: [
      "Android application development",
      "iOS application development",
      "Cross-platform applications",
      "Mobile backend development",
      "Third-party API integrations",
      "Application maintenance and updates",
    ],
    applications: [
      "Social and community applications",
      "Business mobile applications",
      "E-commerce apps",
      "Fundraising and donation apps",
    ],
    gradient: "from-violet-600 to-indigo-400",
    glow: "rgba(139,92,246,0.2)",
  },
  {
    id: "ai",
    number: "04",
    icon: BrainCircuit,
    title: "AI & Intelligent Automation",
    subtitle: "Smarter systems. More efficient workflows.",
    description:
      "We integrate artificial intelligence and automation into digital products and business processes to reduce repetitive work, improve productivity and unlock new ways of working.",
    features: [
      "AI-powered applications",
      "Intelligent chatbots and assistants",
      "Business process automation",
      "AI-assisted information processing",
      "Workflow automation and integrations",
      "Intelligent recommendations",
    ],
    applications: [
      "Customer support automation",
      "Business workflow optimization",
      "Knowledge and information systems",
      "Intelligent digital assistants",
    ],
    gradient: "from-cyan-600 to-blue-500",
    glow: "rgba(34,211,238,0.2)",
  },
  {
    id: "saas",
    number: "05",
    icon: Layers3,
    title: "SaaS & Digital Platforms",
    subtitle: "Scalable platforms built for opportunities.",
    description:
      "We design and develop software products and digital platforms that connect users, simplify services and create opportunities. From the first concept to a scalable platform, we focus on strong foundations.",
    features: [
      "SaaS application development",
      "Multi-tenant architecture",
      "Subscription and billing systems",
      "User and access management",
      "Payment gateway integrations",
      "Platform analytics and dashboards",
    ],
    applications: [
      "Subscription software",
      "Multi-vendor marketplaces",
      "Membership platforms",
      "Digital service platforms",
    ],
    gradient: "from-emerald-500 to-cyan-400",
    glow: "rgba(16,185,129,0.2)",
  },
  {
    id: "transformation",
    number: "06",
    icon: Cloud,
    title: "Digital Transformation",
    subtitle: "Modernizing how organizations operate.",
    description:
      "Technology can transform how organizations deliver services and manage operations. We help businesses identify opportunities for improvement and implement practical digital solutions that support their growth.",
    features: [
      "Business process digitization",
      "Technology consulting",
      "Legacy process modernization",
      "Digital workflow implementation",
      "System integration",
      "Technology strategy and planning",
    ],
    applications: [
      "Business process modernization",
      "Operational efficiency",
      "Digital service delivery",
      "Organizational transformation",
    ],
    gradient: "from-orange-500 to-rose-400",
    glow: "rgba(249,115,22,0.2)",
  },
];

// ================= PROCESS =================

const process = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description:
      "We learn about your business, understand your challenges and define what success looks like.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Strategize",
    description:
      "We develop a practical roadmap, establish priorities and determine the right technical approach.",
  },
  {
    number: "03",
    icon: PenTool,
    title: "Design",
    description:
      "We plan the user experience and interface to make your solution intuitive and effective.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Develop",
    description:
      "We build, integrate and test your solution with attention to performance and quality.",
  },
  {
    number: "05",
    icon: Rocket,
    title: "Launch",
    description:
      "We prepare your solution for deployment and help bring it to the people who need it.",
  },
  {
    number: "06",
    icon: RefreshCw,
    title: "Support & Evolve",
    description:
      "We help maintain and improve your solution as your business and requirements grow.",
  },
];

// ================= AUDIENCES =================

const solutions = [
  {
    icon: Building2,
    title: "For Businesses",
    description:
      "Improve operations, automate workflows and build better digital experiences for your customers.",
  },
  {
    icon: Globe2,
    title: "For Startups",
    description:
      "Turn your idea into a working product with the technology foundation needed to grow.",
  },
  {
    icon: ShoppingCart,
    title: "For Entrepreneurs",
    description:
      "Build marketplaces, e-commerce systems and digital platforms that create new opportunities.",
  },
  {
    icon: Workflow,
    title: "For Organizations",
    description:
      "Modernize administration, membership, communication and service delivery.",
  },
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

const heroFocusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b18]";

const grain = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const gridLines =
  "linear-gradient(to right, var(--grid) 1px, transparent 1px), linear-gradient(to bottom, var(--grid) 1px, transparent 1px)";

const edgeFade =
  "radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 100%)";

// ================= SHARED COMPONENTS =================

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
              scale: [1, 1.18, 0.94, 1],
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

function RiseWords({ text, delay = 0.05, gradient = false, dark = false }) {
  return text.split(" ").map((word, i) => (
    <span
      key={`${word}-${i}`}
      className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] mr-[0.26em]"
    >
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, delay: delay + i * 0.07, ease }}
      >
        {gradient ? <GradientText dark>{word}</GradientText> : word}
      </motion.span>
    </span>
  ));
}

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
      className={`max-w-2xl ${
        centered ? "mx-auto text-center" : ""
      } ${className}`}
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
        <RiseWords text={title} />
        {accent && (
          <RiseWords
            text={accent}
            delay={0.05 + titleWords * 0.07}
            gradient
            dark={dark}
          />
        )}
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

function IconTile({
  icon: Icon,
  dark = false,
  size = "w-14 h-14",
  iconSize = 26,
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
      <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-400 to-indigo-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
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

// ================= HERO BACKGROUND =================

function HeroBackground({ mx, my, parallaxY }) {
  const reduce = useReducedMotion();

  const glow = useMotionTemplate`radial-gradient(560px circle at ${mx}px ${my}px, rgba(56,189,248,0.16), transparent 65%)`;
  const gridReveal = useMotionTemplate`radial-gradient(360px circle at ${mx}px ${my}px, #000, transparent 70%)`;

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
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
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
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
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <motion.div
        className="absolute left-1/2 -top-[10%] h-[75%] w-[1100px] -translate-x-1/2 blur-2xl bg-[conic-gradient(from_180deg_at_50%_0%,transparent_36%,rgba(56,189,248,0.28)_50%,transparent_64%)]"
        animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        className="absolute inset-0 [--grid:rgba(148,163,184,0.09)]"
        style={{
          backgroundImage: gridLines,
          backgroundSize: "56px 56px",
          maskImage: edgeFade,
          WebkitMaskImage: edgeFade,
        }}
      />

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

// ================= HERO =================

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
      className="relative isolate overflow-hidden bg-[#060b18] px-4 pb-20 pt-20 text-white sm:px-6 sm:pt-24 lg:pb-28 lg:pt-28"
    >
      <HeroBackground mx={mx} my={my} parallaxY={reduce ? 0 : bgY} />

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-[1280px]"
      >
        <div className="mx-auto mb-14 max-w-4xl text-center lg:mb-16">
          <motion.div {...reveal} className="mb-8">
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
                  What We Do · Our Expertise
                </span>
              </span>
            </div>
          </motion.div>

          <h1 className="font-display mb-7 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[68px]">
            <span className="block">
              <RiseWords text="Technology Solutions" />
            </span>
            <span className="block">
              <RiseWords text="That Move You" delay={0.35} gradient dark />
              <RiseWords text="Forward." delay={0.8} gradient dark />
            </span>
          </h1>

          <motion.p
            {...reveal}
            custom={3}
            className="mx-auto max-w-3xl text-base leading-8 text-slate-300 md:text-lg"
          >
            From custom software and mobile applications to intelligent
            automation and scalable digital platforms, we create technology that
            helps businesses and organizations achieve more.
          </motion.p>

          <motion.div
            {...reveal}
            custom={4}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <Magnetic>
              <Link
                to="/contact"
                className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_auto] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/40 transition-all duration-700 hover:bg-right hover:shadow-xl hover:shadow-cyan-500/40 ${heroFocusRing}`}
              >
                <span className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 -translate-x-full bg-white/30 blur-md transition-transform duration-1000 group-hover:translate-x-[420%]" />
                <span className="relative text-white">Start a Project</span>
                <ArrowUpRight
                  size={18}
                  className="relative text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Magnetic>

            <Magnetic>
              <Link
                to="/about"
                className={`inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:border-cyan-300/60 hover:bg-white/10 ${heroFocusRing}`}
              >
                <span className="text-white">About Kingware</span>
                <ArrowRight
                  size={17}
                  className="text-white transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        {/* Service overview bento */}

        <div className="mx-auto grid max-w-[1080px] grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.a
                key={service.id}
                href={`#${service.id}`}
                variants={fadeUp}
                custom={index + 4}
                initial="hidden"
                animate="visible"
                whileHover={reduce ? undefined : { y: -5 }}
                className={`group relative flex min-h-[140px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-center backdrop-blur-xl transition-colors hover:border-cyan-300/40 hover:bg-white/[0.09] ${heroFocusRing}`}
              >
                <span className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-400/10 opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="relative mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-cyan-300 transition-colors group-hover:bg-blue-500/30">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <span className="relative text-xs font-semibold leading-5 text-slate-200">
                  {service.title.replace(" Development", "")}
                </span>

                <span className="relative mt-2 text-[10px] font-bold tracking-widest text-slate-500">
                  {service.number}
                </span>
              </motion.a>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

// ================= INTRODUCTION =================

function CapabilitiesIntro() {
  const reduce = useReducedMotion();
  const imageRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const capabilityItems = [
    {
      icon: Code2,
      title: "Engineering",
      text: "Building reliable software",
    },
    {
      icon: BrainCircuit,
      title: "Intelligence",
      text: "Making systems smarter",
    },
    {
      icon: Layers3,
      title: "Innovation",
      text: "Creating new possibilities",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <Orb
        className="top-10 -left-40 h-[420px] w-[420px] bg-cyan-100/70"
        duration={22}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Our Capabilities"
            title="More Than Technology."
            accent="Solutions That Matter."
            description="The right technology should make things better. It should simplify processes, improve experiences and open new possibilities."
          />

          <motion.p
            {...reveal}
            custom={3}
            className="mb-8 mt-5 max-w-xl leading-8 text-slate-600"
          >
            At Kingware Technologies, we approach every project by understanding
            the problem first. We then combine technical expertise, thoughtful
            design and practical development to create solutions that serve real
            needs.
          </motion.p>

          <motion.div {...reveal} custom={4}>
            <Link
              to="/contact"
              className={`group inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700 ${focusRing}`}
            >
              Tell us about your idea
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>

        <div ref={imageRef} className="relative">
          <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-blue-500/20 to-cyan-300/20 blur-2xl" />

          <motion.div
            initial={
              reduce ? false : { clipPath: "inset(0 0 100% 0 round 28px)" }
            }
            whileInView={{ clipPath: "inset(0 0 0% 0 round 28px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease }}
            className="relative min-h-[390px] overflow-hidden rounded-[28px] bg-[#0b1430] p-8 sm:min-h-[460px] sm:p-10"
          >
            <motion.img
              src={smoothbg}
              alt="Abstract technology-inspired visual"
              loading="lazy"
              decoding="async"
              style={reduce ? undefined : { y: imageY, scale: 1.2 }}
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />

            <div className="absolute inset-0 bg-gradient-to-br from-[#0b1424]/90 via-blue-950/65 to-cyan-950/50" />

            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: gridLines,
                backgroundSize: "40px 40px",
                "--grid": "rgba(255,255,255,0.2)",
              }}
            />

            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

            <div className="relative flex h-full min-h-[330px] flex-col justify-center gap-4">
              {capabilityItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    {...reveal}
                    custom={index}
                    className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 shadow-lg backdrop-blur-xl"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-cyan-200">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm text-blue-100/75">
                        {item.text}
                      </p>
                    </div>

                    <CheckCircle2
                      size={18}
                      className="ml-auto shrink-0 text-cyan-300"
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            {...reveal}
            custom={4}
            className="absolute -bottom-7 left-4 max-w-[250px] sm:-left-8"
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#12203a] to-[#0b1424] p-6 text-white shadow-2xl shadow-slate-900/30"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white">
                <Sparkles size={20} />
              </div>

              <p className="font-display text-xl font-bold leading-snug">
                Innovation with Purpose.
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Creating solutions that make a meaningful difference.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ================= SERVICE CARD =================

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  const featured = index === 0 || index === 5;

  return (
    <SpotlightCard
      {...reveal}
      custom={index % 3}
      surface={
        featured ? "bg-gradient-to-br from-[#0b1430] to-[#14123a]" : "bg-white"
      }
      ring={featured ? "bg-white/10" : "bg-slate-200/80"}
      glow={featured ? "rgba(96,165,250,0.2)" : service.glow}
      inner={featured ? "p-8 lg:p-9" : "p-8"}
      className={`h-full shadow-sm transition-shadow duration-500 hover:shadow-2xl ${
        featured ? "hover:shadow-blue-900/30" : "hover:shadow-blue-200/50"
      }`}
    >
      {featured && (
        <Icon
          aria-hidden="true"
          size={180}
          strokeWidth={1}
          className="pointer-events-none absolute -bottom-8 -right-6 text-white/[0.04]"
        />
      )}

      <div className="relative mb-7 flex items-center justify-between">
        <IconTile icon={Icon} dark={featured} />

        <span
          className={`text-sm font-bold tabular-nums ${
            featured ? "text-white/30" : "text-slate-300"
          }`}
        >
          {service.number}
        </span>
      </div>

      <h3
        className={`relative mb-3 font-display text-xl font-bold sm:text-2xl ${
          featured ? "text-white" : "text-slate-950"
        }`}
      >
        {service.title}
      </h3>

      <p
        className={`relative mb-4 text-sm font-semibold ${
          featured ? "text-cyan-300" : "text-blue-600"
        }`}
      >
        {service.subtitle}
      </p>

      <p
        className={`relative mb-7 text-sm leading-7 ${
          featured ? "text-slate-300" : "text-slate-500"
        }`}
      >
        {service.description}
      </p>

      <div
        className={`relative border-t pt-5 ${
          featured ? "border-white/10" : "border-slate-100"
        }`}
      >
        <p
          className={`mb-4 text-xs font-bold uppercase tracking-wider ${
            featured ? "text-slate-200" : "text-slate-800"
          }`}
        >
          What we deliver
        </p>

        <ul className="space-y-3">
          {service.features.slice(0, 4).map((feature) => (
            <li
              key={feature}
              className={`flex items-start gap-2.5 text-sm ${
                featured ? "text-slate-300" : "text-slate-500"
              }`}
            >
              <CheckCircle2
                size={16}
                className="mt-0.5 shrink-0 text-cyan-500"
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto pt-7">
        <Link
          to="/contact"
          className={`inline-flex items-center gap-2 rounded-sm text-sm font-semibold ${
            featured
              ? `text-cyan-300 hover:text-cyan-200 ${heroFocusRing}`
              : `text-blue-600 hover:text-blue-700 ${focusRing}`
          }`}
        >
          <span>Discuss your project</span>
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </div>
    </SpotlightCard>
  );
}

// ================= SERVICE APPLICATIONS =================

function ServiceApplications({ service }) {
  return (
    <div className="mt-7 border-t border-slate-100 pt-6">
      <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-800">
        Where it makes an impact
      </p>

      <div className="flex flex-wrap gap-2">
        {service.applications.map((application) => (
          <span
            key={application}
            className="rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1.5 text-xs font-medium text-blue-700"
          >
            {application}
          </span>
        ))}
      </div>
    </div>
  );
}

// ================= PROCESS CARD =================

function ProcessCard({ step, index }) {
  const Icon = step.icon;
  const isLast = index === process.length - 1;

  return (
    <motion.div {...reveal} custom={index} className="group relative">
      {!isLast && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.4 + index * 0.2, ease }}
          className="absolute left-[4.5rem] right-[-2rem] top-7 hidden h-px origin-left bg-gradient-to-r from-blue-500 via-cyan-300 to-transparent lg:block"
        />
      )}

      <div className="relative mb-6 h-14 w-14">
        <span className="absolute inset-0 rounded-2xl bg-blue-500/40 opacity-0 group-hover:animate-ping group-hover:opacity-100 [animation-duration:2s] motion-reduce:animate-none" />
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-600/30 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-3">
          <Icon size={25} strokeWidth={1.8} />
        </div>
      </div>

      <span className="mb-2 block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-sm font-bold tabular-nums text-transparent">
        {step.number}
      </span>

      <h3 className="mb-3 font-display text-xl font-bold text-slate-950">
        {step.title}
      </h3>

      <p className="max-w-xs text-sm leading-7 text-slate-500">
        {step.description}
      </p>
    </motion.div>
  );
}

// ================= SOLUTION CARD =================

function SolutionCard({ item, index }) {
  const Icon = item.icon;

  return (
    <SpotlightCard
      {...reveal}
      custom={index}
      surface="bg-white"
      ring="bg-slate-200/80"
      glow="rgba(37,99,235,0.13)"
      inner="p-7"
      className="h-full shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-blue-100/70"
    >
      <div className="mb-6">
        <IconTile icon={Icon} />
      </div>

      <h3 className="mb-3 font-display text-xl font-bold text-slate-950">
        {item.title}
      </h3>

      <p className="text-sm leading-7 text-slate-500">{item.description}</p>
    </SpotlightCard>
  );
}

// ================= WHY KINGWARE =================

function WhyKingware() {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation Driven",
      description: "We explore better possibilities through technology.",
    },
    {
      icon: ShieldCheck,
      title: "Quality Focused",
      description: "We prioritize reliability and performance.",
    },
    {
      icon: Target,
      title: "Purpose Built",
      description: "We create solutions around real needs.",
    },
    {
      icon: Globe2,
      title: "Built to Scale",
      description: "We design with future growth in mind.",
    },
  ];

  return (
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

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [--grid:rgba(148,163,184,0.07)]"
        style={{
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

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <SectionHeading
            dark
            eyebrow="Why Kingware"
            title="The Right Partner for Your"
            accent="Digital Journey."
            description="Great technology starts with understanding what matters. We focus on creating solutions that are useful, reliable and ready to evolve with your needs."
          />

          <motion.div {...reveal} custom={3} className="mt-9">
            <Magnetic>
              <Link
                to="/about"
                className={`group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-xl ${heroFocusRing}`}
              >
                <span className="text-white">Discover Kingware</span>
                <ArrowUpRight
                  size={18}
                  className="text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {values.map((item, index) => (
            <SpotlightCard
              key={item.title}
              {...reveal}
              custom={index}
              surface="bg-[#0f1a31]"
              ring="bg-white/10"
              glow="rgba(96,165,250,0.2)"
              inner="p-7"
              className="h-full"
            >
              <div className="mb-6">
                <IconTile
                  icon={item.icon}
                  dark
                  size="w-11 h-11"
                  iconSize={22}
                />
              </div>

              <h3 className="mb-2 font-display text-lg font-bold text-white">
                {item.title}
              </h3>

              <p className="text-sm leading-7 text-slate-400">
                {item.description}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ================= FINAL CTA =================

function FinalCTA() {
  const reduce = useReducedMotion();

  return (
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

          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-[#0b1424]/40" />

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
              <Sparkles size={14} className="text-cyan-300" />
              <span className="text-xs font-semibold tracking-wide">
                Let's create what's next
              </span>
            </div>

            <h2 className="mb-7 font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance md:text-6xl">
              Have a Project in Mind? Let's Build Something{" "}
              <span className="bg-gradient-to-r from-cyan-200 via-white to-cyan-200 bg-clip-text text-transparent">
                Extraordinary.
              </span>
            </h2>

            <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-blue-100">
              Tell us about your idea, your business or the challenge you're
              looking to solve. Let's explore what technology can make possible.
            </p>

            <Magnetic>
              <Link
                to="/contact"
                className={`group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-semibold text-blue-700 shadow-xl shadow-blue-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl ${focusRing}`}
              >
                <span className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-blue-200/70 to-transparent -translate-x-full transition-transform duration-1000 group-hover:translate-x-[450%]" />
                <span className="relative text-blue-700">
                  Let's Discuss Your Project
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
  );
}

// ================= COMPONENT =================

export default function Services() {
  return (
    <MotionConfig reducedMotion="user">
      <SEO
        title="Software Development Services"
        description="Explore Kingware Technologies' software development services, including custom software, web and mobile app development, AI and intelligent automation, SaaS platforms, and digital transformation."
        path="/services"
      />

      <ScrollProgress />

      <main className="overflow-hidden text-slate-900 antialiased">
        <Hero />

        {/* INTRODUCTION */}

        <CapabilitiesIntro />

        {/* CORE SERVICES */}

        <section className="relative overflow-hidden border-y border-slate-100 bg-gradient-to-b from-slate-50 to-white py-24 lg:py-32">
          <Orb
            className="-right-10 -top-20 h-[460px] w-[460px] bg-blue-100/70"
            duration={20}
          />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              className="mb-14"
              eyebrow="Our Services"
              title="Everything You Need to"
              accent="Build and Grow."
              description="Explore our technology services and discover how we can help turn your ideas, challenges and opportunities into practical digital solutions."
            />

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-28 h-full"
                >
                  <ServiceCard service={service} index={index} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO WE SERVE */}

        <section className="relative overflow-hidden bg-white py-24 lg:py-32">
          <Orb
            className="-left-40 top-10 h-[420px] w-[420px] bg-cyan-100/60"
            duration={22}
          />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              className="mb-14"
              eyebrow="Who We Serve"
              title="Technology for Different"
              accent="Ambitions."
              description="Whether you're launching a new idea, improving an existing business or transforming an organization, we help you find the right technology approach."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {solutions.map((item, index) => (
                <SolutionCard key={item.title} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* DEVELOPMENT PROCESS */}

        <section className="relative overflow-hidden border-y border-slate-100 bg-gradient-to-b from-slate-50 to-white py-24 lg:py-32">
          <Orb
            className="left-1/2 top-0 h-[350px] w-[500px] bg-cyan-100/60"
            duration={24}
          />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading
              centered
              className="mb-16"
              eyebrow="Our Process"
              title="From Concept to"
              accent="Successful Delivery."
              description="A structured and collaborative approach helps us turn ideas into solutions that work."
            />

            <ol className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {process.map((step, index) => (
                <li key={step.number}>
                  <ProcessCard step={step} index={index} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WHY KINGWARE */}

        <WhyKingware />

        {/* FINAL CTA */}

        <FinalCTA />
      </main>
    </MotionConfig>
  );
}
