import { Link } from "react-router-dom";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  Mail,
  MapPin,
  Globe2,
  MessageCircle,
  Send,
} from "lucide-react";
import kingwareLogo from "../assets/kingwarelongwht.png";

const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, delay: i * 0.09, ease },
  }),
};

const reveal = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-60px" },
  variants: fadeUp,
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1424]";

const socials = [
  { icon: Globe2, label: "Website", href: "#" },
  { icon: MessageCircle, label: "Community", href: "#" },
  { icon: Send, label: "Social Media", href: "#" },
];

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Our Products", path: "/products" },
  { name: "Insights", path: "/insights" },
  { name: "Contact", path: "/contact" },
];

function Orb({ className = "", drift = 40, duration = 18, delay = 0 }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
      animate={
        reduce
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

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className={`group inline-flex w-fit items-center gap-2 rounded-sm text-sm text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-white ${focusRing}`}
    >
      <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
        {children}
      </span>
    </Link>
  );
}

function ColumnTitle({ children }) {
  return (
    <h3 className="mb-6 flex items-center gap-3 font-display text-lg font-bold">
      <span className="h-px w-6 bg-gradient-to-r from-blue-400 to-cyan-300" />
      {children}
    </h3>
  );
}

export default function Footer() {
  const reduce = useReducedMotion();

  const scrollToTop = () =>
    window.scrollTo({
      top: 0,
      behavior: reduce ? "auto" : "smooth",
    });

  return (
    <MotionConfig reducedMotion="user">
      <footer className="relative overflow-hidden bg-gradient-to-b from-[#0b1424] via-[#0b1424] to-[#0a1020] pt-20 pb-8 text-white">
        {/* Gradient top edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent"
        />

        {/* Ambient light */}
        <Orb className="-left-32 -top-40 h-[420px] w-[420px] bg-blue-600/20" />

        <Orb
          className="-bottom-48 right-0 h-[480px] w-[480px] bg-cyan-500/10"
          duration={22}
          delay={3}
        />

        <Orb
          className="left-1/2 top-1/3 h-[300px] w-[300px] bg-indigo-500/10"
          duration={26}
          delay={6}
        />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 pb-16 md:grid-cols-2 lg:grid-cols-4">
            {/* BRAND */}
            <motion.div {...reveal} className="lg:col-span-2">
              <Link
                to="/"
                aria-label="Kingware Technologies home"
                className={`group mb-6 inline-flex items-center rounded-lg ${focusRing}`}
              >
                <img
                  src={kingwareLogo}
                  alt="Kingware Technologies"
                  className="h-12 w-auto max-w-[240px] object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-14"
                />
              </Link>

              <p className="mb-8 max-w-md leading-7 text-slate-400">
                We build innovative software, intelligent digital solutions and
                technology products that empower businesses, connect people and
                transform experiences.
              </p>

              {/* SOCIAL LINKS */}
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className={`group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:text-white hover:shadow-lg hover:shadow-blue-600/30 ${focusRing}`}
                  >
                    <span className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <Icon size={17} className="relative" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* QUICK LINKS */}
            <motion.div {...reveal} custom={1}>
              <ColumnTitle>Quick Links</ColumnTitle>

              <nav aria-label="Footer" className="flex flex-col gap-3.5">
                {quickLinks.map((link) => (
                  <FooterLink key={link.path} to={link.path}>
                    {link.name}
                  </FooterLink>
                ))}
              </nav>
            </motion.div>

            {/* CONTACT */}
            <motion.div {...reveal} custom={2}>
              <ColumnTitle>Get in Touch</ColumnTitle>

              <div className="mb-5 flex items-start gap-3 text-sm text-slate-400">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Mail size={17} />
                </span>
                <span className="pt-2">kingwaretech@gmail.com</span>
              </div>

              <div className="mb-8 flex items-start gap-3 text-sm text-slate-400">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <MapPin size={17} />
                </span>
                <span className="pt-2">
                  Nigeria · Serving clients worldwide
                </span>
              </div>

              <Link
                to="/contact"
                className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_auto] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-[background-position,box-shadow] duration-700 hover:bg-right hover:shadow-xl hover:shadow-blue-500/40 ${focusRing}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -left-1/3 w-1/3 -translate-x-full -skew-x-12 bg-white/30 blur-md transition-transform duration-1000 ease-out group-hover:translate-x-[420%]"
                />

                <span className="relative text-white">Start a Project</span>

                <ArrowRight
                  size={17}
                  className="relative text-white transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>

          {/* BOTTOM */}
          <motion.div
            {...reveal}
            className="relative flex flex-col items-center justify-between gap-5 pt-7 text-sm text-slate-500 md:flex-row"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
            />

            <p>
              © {new Date().getFullYear()} Kingware Technologies. All rights
              reserved.
            </p>

            <div className="flex items-center gap-6">
              <Link
                to="/privacy"
                className={`rounded-sm transition-colors hover:text-white ${focusRing}`}
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                className={`rounded-sm transition-colors hover:text-white ${focusRing}`}
              >
                Terms of Use
              </Link>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className={`group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:text-white ${focusRing}`}
              >
                <ArrowUp
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </footer>
    </MotionConfig>
  );
}
