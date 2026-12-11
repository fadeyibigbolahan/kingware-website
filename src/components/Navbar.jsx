import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import kingwareLogo from "../assets/kingwarelong.png";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Products", path: "/products" },
  { name: "Insights", path: "/insights" },
];

const ease = [0.22, 1, 0.36, 1];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 12);
  });

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu();
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) closeMenu();
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease }}
        className={`sticky top-0 z-50 backdrop-blur-2xl transition-[background-color,box-shadow] duration-300 ${
          scrolled || menuOpen
            ? "bg-white/90 shadow-[0_8px_30px_-12px_rgba(15,27,51,0.18)]"
            : "bg-white/75"
        }`}
      >
        {/* Gradient border */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-300/70 to-transparent transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-50"
          }`}
        />

        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-300 ease-out lg:px-8 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* BRAND LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="Kingware Technologies home"
            className={`group flex shrink-0 items-center rounded-lg ${focusRing}`}
          >
            <img
              src={kingwareLogo}
              alt="Kingware Technologies"
              className={`w-auto object-contain transition-all duration-300 group-hover:scale-[1.03] ${
                scrolled ? "h-9 max-w-[190px]" : "h-11 max-w-[220px]"
              }`}
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div
            className="hidden items-center gap-1 lg:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onMouseEnter={() => setHovered(item.path)}
                onFocus={() => setHovered(item.path)}
                onBlur={() => setHovered(null)}
                className="relative rounded-full px-4 py-2 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {({ isActive }) => (
                  <>
                    {hovered === item.path && (
                      <motion.span
                        layoutId="nav-hover"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-slate-900/[0.05]"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}

                    <span
                      style={{
                        color: isActive
                          ? "#2563EB"
                          : hovered === item.path
                            ? "#020617"
                            : "#475569",
                      }}
                      className="relative transition-colors duration-200"
                    >
                      {item.name}
                    </span>

                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        className="absolute -bottom-0.5 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* DESKTOP CTA */}
          <Link
            to="/contact"
            style={{ color: "#ffffff" }}
            className={`group relative hidden items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_auto] px-6 py-3 text-sm font-semibold shadow-lg shadow-blue-600/25 transition-[background-position,box-shadow,transform] duration-700 hover:-translate-y-0.5 hover:bg-right hover:shadow-xl hover:shadow-blue-600/40 lg:inline-flex ${focusRing}`}
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 -left-1/3 w-1/3 -translate-x-full -skew-x-12 bg-white/30 blur-md transition-transform duration-1000 ease-out group-hover:translate-x-[420%]"
            />

            <span className="relative" style={{ color: "#ffffff" }}>
              Let's Talk
            </span>

            <ArrowUpRight
              size={17}
              color="#ffffff"
              className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`relative flex h-11 w-11 items-center justify-center rounded-full text-slate-800 transition-colors hover:bg-slate-900/[0.05] hover:text-blue-600 lg:hidden ${focusRing}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {menuOpen ? <X size={25} /> : <Menu size={25} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                aria-hidden="true"
                onClick={closeMenu}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 -z-10 bg-slate-950/30 backdrop-blur-sm lg:hidden"
              />

              <motion.div
                id="mobile-navigation"
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.35, ease }}
                className="absolute inset-x-3 top-full mt-2 overflow-hidden rounded-3xl border border-white bg-white/95 shadow-2xl shadow-blue-900/20 backdrop-blur-2xl lg:hidden"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"
                />

                <div className="flex flex-col gap-1 p-4">
                  {/* Mobile logo */}
                  <div className="mb-3 border-b border-slate-100 px-3 pb-4">
                    <img
                      src={kingwareLogo}
                      alt="Kingware Technologies"
                      className="h-9 w-auto max-w-[190px] object-contain"
                    />
                  </div>

                  {navigation.map((item, i) => (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.08 + i * 0.05,
                        ease,
                      }}
                    >
                      <NavLink
                        to={item.path}
                        end={item.path === "/"}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                          `flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-colors ${
                            isActive
                              ? "bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-600"
                              : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {item.name}
                            {isActive && (
                              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-blue-600 to-cyan-400" />
                            )}
                          </>
                        )}
                      </NavLink>
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.12 + navigation.length * 0.05,
                      ease,
                    }}
                    className="pt-3"
                  >
                    <Link
                      to="/contact"
                      onClick={closeMenu}
                      style={{ color: "#ffffff" }}
                      className={`group relative flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_auto] px-5 py-3.5 text-center font-semibold shadow-lg shadow-blue-600/25 transition-[background-position] duration-700 hover:bg-right ${focusRing}`}
                    >
                      <span style={{ color: "#ffffff" }}>Let's Talk</span>

                      <ArrowUpRight size={18} color="#ffffff" />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.header>
    </MotionConfig>
  );
}
