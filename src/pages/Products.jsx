import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Users,
  ShoppingBag,
  HeartHandshake,
  Network,
  Sparkles,
  Layers3,
  ShieldCheck,
  Zap,
  Globe2,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const products = [
  {
    number: "01",
    name: "Fagis",
    category: "Organization Management",
    tagline: "Everything your organization needs to operate better.",
    description:
      "Fagis is an organization management platform designed to help associations, communities, institutions, and membership-based organizations manage their operations from one place.",
    features: [
      "Membership management",
      "Events and scheduling",
      "Member engagement",
      "Payments and finance",
      "Communication and automation",
      "Analytics and reporting",
    ],
    icon: Users,
    accent: "from-blue-500 to-cyan-400",
    glow: "bg-blue-500/20",
    text: "text-blue-400",
    url: "https://fagis.io",
    label: "Explore Fagis",
  },
  {
    number: "02",
    name: "Rhemax",
    category: "Social Networking",
    tagline: "Bringing people, communities, and knowledge together.",
    description:
      "Rhemax is a social networking platform built around meaningful connections, community participation, and expert knowledge. It aims to make discovering and sharing valuable information easier.",
    features: [
      "Social networking",
      "Community discussions",
      "Expert answers",
      "Knowledge sharing",
      "Content discovery",
      "Meaningful interactions",
    ],
    icon: Network,
    accent: "from-violet-500 to-fuchsia-400",
    glow: "bg-violet-500/20",
    text: "text-violet-400",
    url: "/contact",
    label: "Discover Rhemax",
  },
  {
    number: "03",
    name: "Trustmart",
    category: "Digital Commerce",
    tagline: "A better way to connect sellers and buyers.",
    description:
      "Trustmart is a multivendor commerce platform designed to bring multiple sellers and customers together in one marketplace, making online buying and selling more accessible.",
    features: [
      "Multivendor marketplace",
      "Vendor storefronts",
      "Product management",
      "Shopping cart and checkout",
      "Order management",
      "Secure payment integration",
    ],
    icon: ShoppingBag,
    accent: "from-emerald-500 to-teal-400",
    glow: "bg-emerald-500/20",
    text: "text-emerald-400",
    url: "/contact",
    label: "Discover Trustmart",
  },
  {
    number: "04",
    name: "Fundraising Cup",
    category: "Fundraising & Social Impact",
    tagline: "Technology that brings communities together for good.",
    description:
      "Fundraising Cup is a community-driven platform designed to support charitable giving, fundraising campaigns, social engagement, and connections between people who want to make a difference.",
    features: [
      "Fundraising campaigns",
      "One-time and recurring donations",
      "Community engagement",
      "Live audio rooms",
      "Member recommendations",
      "Moderation and safety tools",
    ],
    icon: HeartHandshake,
    accent: "from-orange-500 to-amber-400",
    glow: "bg-orange-500/20",
    text: "text-orange-400",
    url: "/contact",
    label: "Discover Fundraising Cup",
  },
];

const capabilities = [
  {
    icon: Layers3,
    title: "Purpose-built platforms",
    description:
      "Each product is designed around a specific problem, audience, and real-world use case.",
  },
  {
    icon: Sparkles,
    title: "Continuous innovation",
    description:
      "We evolve our products with thoughtful improvements and emerging technologies.",
  },
  {
    icon: ShieldCheck,
    title: "Built with care",
    description:
      "We prioritize usability, reliability, and the needs of the people using our platforms.",
  },
];

function Reveal({ children, delay = 0, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-px w-8 bg-cyan-400" />
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
        {children}
      </span>
    </div>
  );
}

function ProductCard({ product, index }) {
  const Icon = product.icon;

  return (
    <Reveal delay={index * 0.08}>
      <article className="group relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-[#101827] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-white/20 sm:p-9">
        <div
          className={`pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full ${product.glow} opacity-40 blur-[90px] transition-opacity duration-500 group-hover:opacity-80`}
        />

        <div className="relative z-10">
          <div className="mb-10 flex items-center justify-between">
            <span className="text-sm font-medium tracking-widest text-white/30">
              {product.number}
            </span>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
              <Icon size={25} className={product.text} />
            </div>
          </div>

          <p
            className={`mb-3 text-xs font-semibold uppercase tracking-[0.18em] ${product.text}`}
          >
            {product.category}
          </p>

          <h2 className="mb-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {product.name}
          </h2>

          <p className="mb-5 text-lg font-medium leading-relaxed text-white/80">
            {product.tagline}
          </p>

          <p className="mb-8 text-sm leading-7 text-slate-400">
            {product.description}
          </p>

          <div className="mb-9">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              Key capabilities
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {product.features.map((feature) => (
                <div key={feature} className="flex items-start gap-2.5">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r ${product.accent}`}
                  />
                  <span className="text-sm text-slate-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <a
              href={product.url}
              target={product.url.startsWith("http") ? "_blank" : undefined}
              rel={product.url.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-cyan-400"
            >
              {product.label}
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Products() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen overflow-hidden bg-[#080e19] text-white">
      <SEO
        title="Our Digital Products"
        description="Discover Kingware Technologies' digital products: Fagis for organization management, Rhemax for social networking, Trustmart for digital commerce, and Fundraising Cup for fundraising and social impact."
        path="/products"
      />

      {/* HERO */}
      <section className="relative px-5 pb-24 pt-32 sm:px-8 sm:pb-32 sm:pt-40">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[550px] w-[850px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow>Our Products</Eyebrow>
          </Reveal>

          <div className="grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <Reveal delay={0.1}>
              <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Technology designed to
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                  move things forward.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="max-w-lg lg:pb-2">
                <p className="text-base leading-8 text-slate-400 sm:text-lg">
                  We build digital products that solve real problems, empower
                  people, connect communities, and create new possibilities for
                  businesses and organizations.
                </p>

                <a
                  href="#our-products"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition-colors hover:text-white"
                >
                  Explore our products
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </Reveal>
          </div>

          {/* PRODUCT OVERVIEW VISUAL */}
          <Reveal delay={0.25} className="mt-20">
            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#15243b] via-[#101a2b] to-[#0d1523] p-7 sm:p-12">
              <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-[100px]" />

              <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                    The Kingware ecosystem
                  </span>

                  <h2 className="mt-5 max-w-lg text-3xl font-bold leading-tight sm:text-4xl">
                    Different solutions.
                    <span className="block text-slate-400">
                      One vision for better technology.
                    </span>
                  </h2>

                  <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
                    From managing organizations to connecting communities and
                    enabling commerce, our products address different needs
                    through purposeful technology.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {products.map((product) => {
                    const Icon = product.icon;

                    return (
                      <div
                        key={product.name}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.08]"
                      >
                        <div
                          className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] ${product.text}`}
                        >
                          <Icon size={21} />
                        </div>
                        <p className="text-sm font-bold text-white">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {product.category}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="our-products" className="px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow>What we're building</Eyebrow>

            <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                Our products are built around
                <span className="text-slate-500"> real-world needs.</span>
              </h2>

              <p className="max-w-md text-sm leading-7 text-slate-400">
                Explore the platforms we're developing to make everyday
                experiences simpler, smarter, and more connected.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {products.map((product, index) => (
              <ProductCard key={product.name} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="relative border-y border-white/[0.06] bg-[#0c1422] px-5 py-24 sm:px-8 sm:py-28">
        <div className="pointer-events-none absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <Eyebrow>Our philosophy</Eyebrow>

              <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                We don't just build products.
                <span className="block text-slate-500">
                  We build possibilities.
                </span>
              </h2>

              <p className="mt-7 max-w-lg text-sm leading-8 text-slate-400">
                Every product begins with a problem worth solving. We combine
                technology, thoughtful design, and practical innovation to
                create platforms that serve people and businesses in meaningful
                ways.
              </p>
            </Reveal>

            <div className="grid gap-8">
              {capabilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={item.title} delay={index * 0.1}>
                    <div className="flex gap-5 border-b border-white/10 pb-8 last:border-0">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                        <Icon size={22} />
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-7 text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#172b49] via-[#111e33] to-[#101827] px-7 py-16 text-center sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[100px]" />

            <div className="relative">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                <Globe2 size={26} />
              </div>

              <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                Have an idea that could become our next big thing?
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                We're always exploring new possibilities. Let's discuss how
                technology can help bring your idea to life.
              </p>

              <Link
                to="/contact"
                style={{
                  color: "#0b1423",
                  backgroundColor: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
                className="mt-9 inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300"
              >
                <span style={{ color: "#0b1423" }}>Let's build something</span>
                <ArrowUpRight size={18} color="#0b1423" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
