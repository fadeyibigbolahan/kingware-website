import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Clock3,
  CalendarDays,
  Sparkles,
  Cpu,
  Code2,
  Lightbulb,
  TrendingUp,
  Layers3,
  X,
  BookOpen,
} from "lucide-react";
import SEO from "../components/SEO";

const categories = [
  "All Insights",
  "Technology",
  "AI & Automation",
  "Software Development",
  "Digital Transformation",
  "Business & Innovation",
];

const articles = [
  {
    id: 1,
    category: "AI & Automation",
    title: "How Artificial Intelligence Is Changing the Way Businesses Operate",
    excerpt:
      "AI is no longer a technology reserved for large enterprises. Discover how businesses can use intelligent tools and automation to improve everyday operations.",
    date: "December 8, 2026",
    readTime: "6 min read",
    featured: true,
    icon: Sparkles,
    theme: "blue",
    content: [
      "Artificial intelligence is changing how businesses approach everyday work. From customer communication to data analysis, intelligent tools are helping teams reduce repetitive tasks and make more informed decisions.",
      "For smaller businesses, the opportunity is particularly interesting. AI-powered assistants, automated workflows, and intelligent customer support tools can help teams achieve more without necessarily increasing their operational workload.",
      "However, adopting AI should not be about using technology simply because it is available. Businesses should identify real operational challenges first, then select tools that solve those problems.",
      "The most effective approach is to start with a specific use case, measure the outcome, and gradually expand automation where it creates genuine value.",
    ],
  },
  {
    id: 2,
    category: "Software Development",
    title: "Why Custom Software Can Give Your Business a Competitive Advantage",
    excerpt:
      "Off-the-shelf tools are useful, but sometimes your business needs something designed around the way you actually work.",
    date: "December 2, 2026",
    readTime: "5 min read",
    icon: Code2,
    theme: "violet",
    content: [
      "Every business has its own processes, customers, and operational requirements. While ready-made software can solve common problems, it may not always accommodate the specific way an organization operates.",
      "Custom software gives businesses the opportunity to build around their actual workflows. This can mean more relevant features, better integration with existing systems, and greater control over how information moves through the organization.",
      "The decision to build custom software should be based on business needs, long-term costs, scalability, and the limitations of available alternatives.",
      "A well-planned custom solution can become a valuable business asset when it is designed to solve a clearly defined problem.",
    ],
  },
  {
    id: 3,
    category: "Digital Transformation",
    title:
      "Digital Transformation Is More Than Just Moving Your Business Online",
    excerpt:
      "A successful digital transformation involves rethinking processes, improving experiences, and making better use of information.",
    date: "November 25, 2026",
    readTime: "7 min read",
    icon: TrendingUp,
    theme: "cyan",
    content: [
      "Digital transformation is often misunderstood as simply creating a website or adopting a new software platform. While these may be important steps, transformation goes much deeper.",
      "It involves examining how an organization works, identifying inefficiencies, and using digital tools to improve the way services are delivered.",
      "This may include automating administrative processes, improving access to information, creating better customer experiences, or connecting disconnected systems.",
      "The strongest digital transformation strategies begin with clear objectives and measurable outcomes rather than technology adoption alone.",
    ],
  },
  {
    id: 4,
    category: "Technology",
    title: "Building Digital Products That Solve Real-World Problems",
    excerpt:
      "The strongest digital products begin with a clear understanding of the people they are designed to serve.",
    date: "November 18, 2026",
    readTime: "4 min read",
    icon: Cpu,
    theme: "indigo",
    content: [
      "A successful digital product is not defined by the number of features it contains. Its real value comes from how effectively it solves a problem for its intended users.",
      "Before development begins, product teams need to understand their audience, the problem being addressed, and the outcomes users expect.",
      "This understanding helps guide product decisions, from interface design and feature prioritization to technical architecture.",
      "Building around real needs creates a stronger foundation for adoption, continuous improvement, and long-term product growth.",
    ],
  },
  {
    id: 5,
    category: "Business & Innovation",
    title: "The Role of Innovation in Building Future-Ready Businesses",
    excerpt:
      "Innovation is not always about creating something entirely new. Sometimes it means finding a smarter way to do what already exists.",
    date: "November 10, 2026",
    readTime: "5 min read",
    icon: Lightbulb,
    theme: "orange",
    content: [
      "Businesses operate in an environment where customer expectations, technology, and competition continue to evolve.",
      "Innovation helps organizations respond to these changes. It can involve improving an existing service, introducing a new business model, or finding a more efficient way to deliver value.",
      "An innovative culture encourages teams to question assumptions, experiment responsibly, and learn from outcomes.",
      "Organizations that make continuous improvement part of their operations are better positioned to adapt as their industries change.",
    ],
  },
  {
    id: 6,
    category: "AI & Automation",
    title: "Practical Ways to Introduce Automation Into Everyday Workflows",
    excerpt:
      "Discover how simple workflow automation can reduce repetitive work and help teams focus on more valuable activities.",
    date: "November 3, 2026",
    readTime: "6 min read",
    icon: Layers3,
    theme: "green",
    content: [
      "Many organizations spend significant time handling repetitive administrative activities. These tasks may include sending follow-up messages, updating records, generating reports, or routing enquiries.",
      "Workflow automation can help reduce this manual workload by connecting systems and defining actions that happen automatically when specific conditions are met.",
      "A useful starting point is to identify processes that are repetitive, predictable, and time-consuming.",
      "Automation should improve the workflow rather than introduce unnecessary complexity. Start small, test carefully, and expand when the results justify it.",
    ],
  },
];

const themeStyles = {
  blue: {
    background: "from-blue-500/20 via-blue-500/5 to-cyan-500/10",
    icon: "text-blue-300",
    orb: "bg-blue-500/20",
  },
  violet: {
    background: "from-violet-500/20 via-violet-500/5 to-fuchsia-500/10",
    icon: "text-violet-300",
    orb: "bg-violet-500/20",
  },
  cyan: {
    background: "from-cyan-500/20 via-cyan-500/5 to-teal-500/10",
    icon: "text-cyan-300",
    orb: "bg-cyan-500/20",
  },
  indigo: {
    background: "from-indigo-500/20 via-indigo-500/5 to-blue-500/10",
    icon: "text-indigo-300",
    orb: "bg-indigo-500/20",
  },
  orange: {
    background: "from-orange-500/20 via-orange-500/5 to-amber-500/10",
    icon: "text-orange-300",
    orb: "bg-orange-500/20",
  },
  green: {
    background: "from-emerald-500/20 via-emerald-500/5 to-teal-500/10",
    icon: "text-emerald-300",
    orb: "bg-emerald-500/20",
  },
};

function Reveal({ children, delay = 0, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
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

function ArticleArtwork({ article, featured = false }) {
  const Icon = article.icon;
  const theme = themeStyles[article.theme];

  return (
    <div
      className={`relative isolate flex h-full min-h-[190px] items-center justify-center overflow-hidden rounded-t-[24px] bg-gradient-to-br ${theme.background} ${
        featured ? "sm:rounded-l-[26px] sm:rounded-tr-none" : ""
      }`}
    >
      <div
        className={`absolute -right-16 -top-16 h-56 w-56 rounded-full ${theme.orb} blur-[65px]`}
      />
      <div className="absolute -bottom-20 -left-12 h-52 w-52 rounded-full bg-white/[0.04] blur-[55px]" />

      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:36px_36px]" />

      <div className="relative flex h-24 w-24 items-center justify-center rounded-[28px] border border-white/15 bg-white/[0.07] shadow-2xl backdrop-blur-xl">
        <Icon size={featured ? 42 : 36} className={theme.icon} />
      </div>

      <div className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
        KINGWARE / INSIGHTS
      </div>

      <div className="absolute right-5 top-5 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
    </div>
  );
}

function ArticleCard({ article, onRead }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[25px] border border-white/[0.08] bg-[#101827] transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan-400/25 hover:shadow-2xl hover:shadow-cyan-950/10">
      <ArticleArtwork article={article} />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            {article.category}
          </span>

          <span className="text-xs text-slate-500">{article.readTime}</span>
        </div>

        <h3 className="text-xl font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-cyan-300">
          {article.title}
        </h3>

        <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
          {article.excerpt}
        </p>

        <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-5">
          <span className="flex items-center gap-2 text-xs text-slate-500">
            <CalendarDays size={13} />
            {article.date}
          </span>

          <button
            type="button"
            onClick={() => onRead(article)}
            style={{ color: "#67e8f9" }}
            className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-white"
          >
            Read preview
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Insights() {
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState("All Insights");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const featuredArticle = articles.find((article) => article.featured);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All Insights" ||
        article.category === activeCategory;

      const search = searchQuery.toLowerCase().trim();

      const matchesSearch =
        !search ||
        article.title.toLowerCase().includes(search) ||
        article.excerpt.toLowerCase().includes(search) ||
        article.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch && !article.featured;
    });
  }, [activeCategory, searchQuery]);

  const visibleFeatured =
    activeCategory === "All Insights" ||
    featuredArticle.category === activeCategory
      ? featuredArticle
      : null;

  const hasSearch = searchQuery.trim().length > 0;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedArticle(null);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#080e19] text-white">
      <SEO
        title="Technology Insights & Articles"
        description="Explore Kingware Technologies insights on artificial intelligence, software development, digital transformation, technology, business innovation, and practical automation."
        path="/insights"
      />

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="pointer-events-none absolute right-0 top-32 h-80 w-80 rounded-full bg-cyan-500/[0.08] blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow>Kingware Insights</Eyebrow>
          </Reveal>

          <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal delay={0.1}>
              <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Ideas that inspire.
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                  Insights that move us forward.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="max-w-lg lg:ml-auto lg:pb-2">
                <p className="text-base leading-8 text-slate-400 sm:text-lg">
                  Explore ideas, perspectives, and practical knowledge on
                  technology, software, artificial intelligence, and the future
                  of digital innovation.
                </p>

                <a
                  href="#latest-insights"
                  style={{ color: "#67e8f9" }}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-white"
                >
                  Explore our insights
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </Reveal>
          </div>

          {/* TOPIC STRIP */}
          <Reveal delay={0.25} className="mt-16">
            <div className="flex flex-wrap gap-3 border-t border-white/10 pt-7">
              {[
                { label: "Technology", icon: Cpu },
                { label: "Artificial Intelligence", icon: Sparkles },
                { label: "Software", icon: Code2 },
                { label: "Innovation", icon: Lightbulb },
              ].map((topic) => {
                const Icon = topic.icon;

                return (
                  <div
                    key={topic.label}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-400"
                  >
                    <Icon size={14} className="text-cyan-400" />
                    {topic.label}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      {visibleFeatured && !hasSearch && (
        <section className="px-5 pb-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-8 bg-cyan-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Featured insight
                </span>
              </div>

              <div className="group grid overflow-hidden rounded-[28px] border border-white/10 bg-[#101827] md:grid-cols-2">
                <div className="min-h-[280px] md:min-h-[440px]">
                  <ArticleArtwork article={featuredArticle} featured />
                </div>

                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                      {featuredArticle.category}
                    </span>

                    <span className="text-xs text-slate-500">
                      Featured article
                    </span>
                  </div>

                  <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                    {featuredArticle.title}
                  </h2>

                  <p className="mt-5 text-sm leading-8 text-slate-400 sm:text-base">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="mt-7 flex items-center gap-5 text-xs text-slate-500">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={14} />
                      {featuredArticle.date}
                    </span>

                    <span className="flex items-center gap-2">
                      <Clock3 size={14} />
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedArticle(featuredArticle)}
                    style={{ color: "#071225", backgroundColor: "#ffffff" }}
                    className="mt-9 inline-flex w-fit items-center gap-3 rounded-full px-7 py-4 text-sm font-bold transition-all hover:-translate-y-1 hover:bg-cyan-300"
                  >
                    <span style={{ color: "#071225" }}>
                      Read article preview
                    </span>
                    <ArrowUpRight size={17} color="#071225" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* LATEST INSIGHTS */}
      <section
        id="latest-insights"
        className="border-t border-white/[0.06] px-5 py-24 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow>Explore & Discover</Eyebrow>

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                  Latest insights
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                  Ideas, perspectives, and practical knowledge to help you
                  understand what's happening in technology.
                </p>
              </div>

              <div className="relative w-full md:max-w-xs">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search insights..."
                  className="w-full rounded-xl border border-white/10 bg-[#101827] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50"
                />
              </div>
            </div>
          </Reveal>

          {/* CATEGORY FILTERS */}
          <Reveal delay={0.1} className="mt-10">
            <div className="flex gap-2 overflow-x-auto pb-3">
              {categories.map((category) => {
                const active = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    style={{
                      color: active ? "#071225" : "#94a3b8",
                      backgroundColor: active ? "#67e8f9" : "transparent",
                    }}
                    className={`shrink-0 rounded-full border px-5 py-3 text-xs font-semibold transition-all ${
                      active
                        ? "border-cyan-300"
                        : "border-white/10 hover:border-cyan-400/30 hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* ARTICLE GRID */}
          {filteredArticles.length > 0 ? (
            <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article, index) => (
                <Reveal key={article.id} delay={(index % 3) * 0.07}>
                  <ArticleCard article={article} onRead={setSelectedArticle} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-white/10 bg-[#101827] px-6 py-16 text-center">
              <Search size={30} className="mx-auto text-slate-500" />
              <h3 className="mt-5 text-xl font-semibold text-white">
                No insights found
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Try another search term or select a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Insights");
                }}
                style={{ color: "#67e8f9" }}
                className="mt-5 text-sm font-semibold hover:text-white"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-blue-400/15 bg-gradient-to-br from-[#152b4d] via-[#111e33] to-[#101827] px-7 py-16 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-cyan-400/15 blur-[100px]" />

            <div className="relative">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                <BookOpen size={25} />
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                Stay curious. Stay informed.
              </p>

              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
                There's always something new to discover.
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
                Keep exploring ideas and perspectives that can help you
                understand technology and what's possible.
              </p>

              <a
                href="#latest-insights"
                style={{ color: "#071225", backgroundColor: "#ffffff" }}
                className="mt-9 inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-bold transition-all hover:-translate-y-1 hover:bg-cyan-300"
              >
                <span style={{ color: "#071225" }}>
                  Explore the latest insights
                </span>
                <ArrowRight size={17} color="#071225" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ARTICLE PREVIEW MODAL */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020713]/90 p-4 backdrop-blur-md"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-preview-title"
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[26px] border border-white/10 bg-[#0d1728] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article preview"
              style={{ color: "#ffffff" }}
              className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 transition hover:bg-white/10"
            >
              <X size={19} />
            </button>

            <div className="h-64 sm:h-72">
              <ArticleArtwork article={selectedArticle} featured />
            </div>

            <div className="p-7 sm:p-10">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                {selectedArticle.category}
              </span>

              <h2
                id="article-preview-title"
                className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
              >
                {selectedArticle.title}
              </h2>

              <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-slate-500">
                <span className="flex items-center gap-2">
                  <CalendarDays size={14} />
                  {selectedArticle.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 size={14} />
                  {selectedArticle.readTime}
                </span>
              </div>

              <div className="mt-8 space-y-5">
                {selectedArticle.content.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-8 text-slate-300 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-9 border-t border-white/10 pt-6">
                <p className="text-xs leading-6 text-slate-500">
                  You're viewing an article preview from Kingware Technologies.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  style={{ color: "#67e8f9" }}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:text-white"
                >
                  Close preview
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
