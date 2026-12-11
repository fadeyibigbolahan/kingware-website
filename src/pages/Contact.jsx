import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageSquare,
  Send,
  Sparkles,
  Clock3,
  Globe2,
  Headphones,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const services = [
  "Custom Software Development",
  "Website Development",
  "Mobile App Development",
  "SaaS Product Development",
  "UI/UX Design",
  "Other Enquiry",
];

const budgets = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
  "Not sure yet",
];

const Reveal = ({ children, delay = 0, className = "" }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Eyebrow = ({ children }) => (
  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">
    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
    {children}
  </div>
);

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary frontend-only submission.
    // Connect this handler to your Fagis form later.
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      company: "",
      service: "",
      budget: "",
      message: "",
    });

    setSubmitted(false);
  };

  return (
    <main className="overflow-hidden bg-[#050B18] text-white">
      <SEO
        title="Contact Us"
        description="Get in touch with Kingware Technologies to discuss custom software development, website and mobile app development, SaaS products, UI/UX design, and digital solutions for your business or organization."
        path="/contact"
      />

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:px-12">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[130px]" />
          <div className="absolute -left-40 top-40 h-[400px] w-[400px] rounded-full bg-cyan-500/[0.08] blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:70px_70px] opacity-30" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow>Let's Start a Conversation</Eyebrow>
          </Reveal>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <Reveal delay={0.1}>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[82px]">
                Let's build
                <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  something great.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="max-w-md pb-2 lg:ml-auto">
                <p className="text-base leading-8 text-slate-400 sm:text-lg">
                  Have an idea, a challenge, or a project in mind? We'd love to
                  hear about it. Let's explore how technology can move your
                  vision forward.
                </p>

                <div className="mt-7 flex items-center gap-3 text-sm font-medium text-cyan-300">
                  <span className="h-px w-10 bg-cyan-400" />
                  Your next big idea starts here.
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CONTACT AREA */}
      <section className="relative px-5 pb-24 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          {/* LEFT SIDE */}
          <Reveal className="flex flex-col">
            <div className="relative flex-1 overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0B1425] p-7 sm:p-9">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/15 blur-[90px]" />

              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <MessageSquare size={21} />
                </div>

                <h2 className="mt-7 text-2xl font-semibold tracking-tight sm:text-3xl">
                  We'd love to hear from you.
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  Whether you're a startup founder, business owner, or
                  organisation looking for a technology partner, our team is
                  ready to listen.
                </p>

                <div className="my-9 h-px bg-white/10" />

                <div className="space-y-7">
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-cyan-300">
                      <Mail size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">Email enquiries</p>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        Reach out to discuss your project or business needs.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-cyan-300">
                      <Clock3 size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">Response time</p>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        We aim to respond to enquiries within 1–2 business days.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-cyan-300">
                      <Globe2 size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">Global reach</p>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        Working with ambitious businesses and organisations
                        across borders.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative mt-12 overflow-hidden rounded-2xl border border-blue-400/15 bg-gradient-to-br from-blue-600/20 to-cyan-500/[0.06] p-6">
                <div className="flex items-center gap-2 text-cyan-300">
                  <Sparkles size={17} />
                  <span className="text-xs font-bold uppercase tracking-[0.16em]">
                    Have an ambitious idea?
                  </span>
                </div>

                <p className="mt-4 text-lg font-medium leading-7">
                  Let's turn your vision into a technology solution that makes a
                  difference.
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Open to new project enquiries
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT SIDE - FORM */}
          <Reveal delay={0.15}>
            <div className="rounded-[28px] border border-white/[0.08] bg-[#0B1425] p-6 sm:p-9 lg:p-10">
              {!submitted ? (
                <>
                  <div className="mb-9">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                      Contact form
                    </p>

                    <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                      Tell us about your project.
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      Share a few details below and we'll get back to you to
                      discuss the next steps.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs font-medium text-slate-300">
                          Full name <span className="text-cyan-400">*</span>
                        </label>

                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          required
                          className="w-full rounded-xl border border-white/10 bg-[#070F1E] px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-xs font-medium text-slate-300">
                          Work email <span className="text-cyan-400">*</span>
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          required
                          className="w-full rounded-xl border border-white/10 bg-[#070F1E] px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-medium text-slate-300">
                        Company / Organisation
                      </label>

                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your company name (optional)"
                        className="w-full rounded-xl border border-white/10 bg-[#070F1E] px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs font-medium text-slate-300">
                          What do you need?
                          <span className="ml-1 text-cyan-400">*</span>
                        </label>

                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full appearance-none rounded-xl border border-white/10 bg-[#070F1E] px-4 py-4 text-sm text-slate-300 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                        >
                          <option value="" disabled>
                            Select a service
                          </option>

                          {services.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-2 block text-xs font-medium text-slate-300">
                          Estimated budget
                        </label>

                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full appearance-none rounded-xl border border-white/10 bg-[#070F1E] px-4 py-4 text-sm text-slate-300 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                        >
                          <option value="">Select a budget</option>

                          {budgets.map((budget) => (
                            <option key={budget} value={budget}>
                              {budget}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-medium text-slate-300">
                        Tell us about your project
                        <span className="ml-1 text-cyan-400">*</span>
                      </label>

                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your idea, goals, requirements, or the challenge you're trying to solve..."
                        rows={6}
                        required
                        className="w-full resize-none rounded-xl border border-white/10 bg-[#070F1E] px-4 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:shadow-cyan-500/20"
                    >
                      Send your enquiry
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>

                    <p className="text-center text-[11px] leading-6 text-slate-500">
                      By submitting this form, you agree to be contacted
                      regarding your enquiry.
                    </p>
                  </form>
                </>
              ) : (
                <div className="flex min-h-[650px] flex-col items-center justify-center text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                    <CheckCircle2 size={38} />
                  </div>

                  <h2 className="mt-7 text-3xl font-semibold">
                    Form preview complete!
                  </h2>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                    Your form interface is ready. Actual enquiry delivery has
                    not been connected yet. We'll connect it to your Fagis form
                    when it's available.
                  </p>

                  <button
                    onClick={resetForm}
                    className="mt-8 flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold transition hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    <ArrowRight size={16} className="rotate-180" />
                    Back to form
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="relative border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <Reveal className="text-center">
            <Eyebrow>What Happens Next</Eyebrow>

            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
              From first conversation to
              <span className="text-cyan-300"> real-world impact.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
              We believe great solutions begin with understanding. Here's what
              you can expect when you reach out.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "We Listen",
                description:
                  "We review your enquiry, understand your goals, and learn about the challenge you're trying to solve.",
                icon: MessageSquare,
              },
              {
                number: "02",
                title: "We Explore",
                description:
                  "We discuss possible solutions, technical requirements, timelines, and the best way forward.",
                icon: Sparkles,
              },
              {
                number: "03",
                title: "We Build",
                description:
                  "Once we're aligned, we work together to transform the idea into a practical digital solution.",
                icon: Headphones,
              },
            ].map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.number} delay={index * 0.1}>
                  <div className="h-full rounded-2xl border border-white/[0.08] bg-[#0B1425] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold tracking-widest text-cyan-300">
                        {step.number}
                      </span>

                      <Icon size={21} className="text-slate-500" />
                    </div>

                    <h3 className="mt-9 text-xl font-semibold">{step.title}</h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-24 sm:px-8 lg:px-12">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-blue-400/20 bg-gradient-to-br from-[#10244B] via-[#10203E] to-[#0B1425] px-7 py-16 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-cyan-400/15 blur-[100px]" />

            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                Your vision. Our technology.
              </p>

              <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
                Ready to make your next big move?
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300">
                Let's have a conversation about what you're building and how we
                can help bring it to life.
              </p>

              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("main")?.scrollIntoView({
                    behavior: shouldReduceMotion ? "auto" : "smooth",
                  });
                }}
                style={{
                  color: "#071225",
                  backgroundColor: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
                className="mt-9 inline-flex items-center justify-center gap-3 rounded-xl px-7 py-4 transition hover:-translate-y-1 hover:bg-cyan-100"
              >
                <span style={{ color: "#071225" }}>Start a Conversation</span>
                <ArrowUpRight size={17} color="#071225" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
};

export default Contact;
