import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  Brain,
  Briefcase,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Coins,
  Compass,
  Cpu,
  Database,
  Eye,
  Film,
  FlaskConical,
  Gamepad2,
  Gauge,
  GitBranch,
  Globe,
  Handshake,
  Layers,
  Lightbulb,
  Megaphone,
  Network,
  Palette,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Video,
  Wand2,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { DIVISIONS } from "../data/siteData";
import { DIVISION_DETAILS, type CapabilityIconKey } from "../data/divisionsData";
import { PageMeta } from "../components/PageMeta";
import { DivisionIcon } from "../components/ProductIcons";
import { DivisionVisual } from "../components/divisions/DivisionVisual";
import { AnimatedCounter } from "../components/AnimatedCounter";
import {
  AmbientFloat,
  KYGON_EASE,
  PulsingDot,
  ScrollReveal,
} from "../components/MotionPrimitives";

const CAPABILITY_ICONS: Record<CapabilityIconKey, LucideIcon> = {
  code: Code2,
  globe: Globe,
  smartphone: Smartphone,
  gamepad: Gamepad2,
  cloud: Cloud,
  shield: ShieldCheck,
  workflow: Workflow,
  brain: Brain,
  eye: Eye,
  bot: Bot,
  cpu: Cpu,
  sparkles: Sparkles,
  database: Database,
  chart: BarChart3,
  gauge: Gauge,
  layers: Layers,
  target: Target,
  trending: TrendingUp,
  film: Film,
  palette: Palette,
  megaphone: Megaphone,
  wand: Wand2,
  video: Video,
  compass: Compass,
  flask: FlaskConical,
  rocket: Rocket,
  lightbulb: Lightbulb,
  gitbranch: GitBranch,
  handshake: Handshake,
  briefcase: Briefcase,
  building: Building2,
  coins: Coins,
  network: Network,
};

export function DivisionDetailPage() {
  const { divisionId } = useParams<{ divisionId: string }>();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);

  const detail = divisionId ? DIVISION_DETAILS[divisionId] : undefined;

  useEffect(() => {
    setActiveStep(0);
  }, [divisionId]);

  if (!detail) {
    return <Navigate to="/divisions" replace />;
  }

  const currentIndex = DIVISIONS.findIndex((d) => d.id === detail.id);
  const prevDivision =
    DIVISIONS[(currentIndex - 1 + DIVISIONS.length) % DIVISIONS.length];
  const nextDivision = DIVISIONS[(currentIndex + 1) % DIVISIONS.length];

  const handleStartProject = () => {
    navigate(`/contact?subject=${encodeURIComponent(detail.inquirySubject)}`);
  };

  return (
    <>
      <PageMeta
        title={`${detail.title} | Kygon Groups`}
        description={detail.summary}
      />

      <div className="relative overflow-hidden bg-white">
        {/* Decorative crimson corner glows matching DivisionsSection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-40 w-64 h-64 rounded-full bg-gradient-to-tr from-[#D90416]/75 via-[#D90416]/25 to-transparent blur-2xl opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-20 w-72 h-72 rounded-full bg-gradient-to-bl from-[#D90416]/70 via-[#FDECEC] to-transparent blur-3xl opacity-45"
        />

        {/* Top 6-Division Quick Switcher Bar (persistent across switches so layoutId pill glides smoothly) */}
        <div className="border-b border-black/[0.05] bg-white/85 backdrop-blur-sm relative z-20">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[#52525B]">
              <Link
                to="/divisions"
                className="inline-flex items-center gap-1.5 text-[#0A0A0D] hover:text-[#D90416] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Divisions</span>
              </Link>
              <span className="text-black/25">/</span>
              <span className="text-[#D90416] font-bold">{detail.title}</span>
            </div>

            <nav
              aria-label="Switch Kygon Division"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
            >
              {DIVISIONS.map((div) => {
                const isActive = div.id === detail.id;
                return (
                  <Link
                    key={div.id}
                    to={`/divisions/${div.id}`}
                    className={`relative shrink-0 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors duration-200 ${
                      isActive
                        ? "text-white"
                        : "text-[#27272A] hover:text-[#D90416] hover:bg-[#FDECEC]/70"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="division-switcher-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#D90416] shadow-[0_6px_16px_rgba(217,4,22,0.28)]"
                      />
                    )}
                    <span className="relative z-10">{div.title}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={detail.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.36, ease: KYGON_EASE }}
          >

          {/* Hero Section */}
          <section className="relative z-10 pt-10 pb-14 sm:pt-14 sm:pb-18">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                {/* Left Copy */}
                <div className="lg:col-span-6 space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: KYGON_EASE }}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#F7F7F8] border border-black/[0.06] px-4 py-1.5 text-[12.5px] font-bold tracking-wide uppercase text-[#0A0A0D]"
                  >
                    <PulsingDot />
                    <span>{detail.badge}</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.06, ease: KYGON_EASE }}
                    className="flex items-center gap-4"
                  >
                    <motion.div
                      whileHover={{ rotate: [0, -6, 6, 0], scale: 1.06 }}
                      transition={{ duration: 0.45 }}
                      className="w-16 h-16 rounded-2xl bg-[#FDECEC]/80 border border-[#D90416]/15 flex items-center justify-center shrink-0 shadow-[0_8px_22px_rgba(217,4,22,0.08)]"
                    >
                      <DivisionIcon iconKey={detail.iconKey} />
                    </motion.div>
                    <div>
                      <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#D90416]">
                        Kygon Groups Division
                      </p>
                      <h1 className="text-[22px] sm:text-[26px] font-extrabold text-[#0A0A0D] leading-tight">
                        {detail.title}
                      </h1>
                    </div>
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.12, ease: KYGON_EASE }}
                    className="text-[36px] sm:text-[46px] xl:text-[52px] font-extrabold tracking-tight leading-[1.08] text-[#0A0A0D]"
                  >
                    {detail.headlineLead}
                    <br />
                    <span className="text-[#D90416]">{detail.headlineAccent}</span>
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.18, ease: KYGON_EASE }}
                    className="text-[16px] sm:text-[18px] leading-relaxed text-[#4B5563] max-w-[540px]"
                  >
                    {detail.summary}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.24, ease: KYGON_EASE }}
                    className="flex flex-wrap items-center gap-3.5 pt-1"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleStartProject}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[#D90416] hover:bg-[#B80312] text-white px-7 py-3.5 text-[15px] font-semibold shadow-[0_12px_28px_rgba(217,4,22,0.28)] transition-colors duration-200 cursor-pointer"
                    >
                      <span>Work With {detail.title}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </motion.button>

                    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                      <Link
                        to="/products"
                        className="inline-flex items-center gap-2 rounded-full border border-[#D90416]/75 bg-white hover:bg-[#FDECEC]/70 text-[#0A0A0D] px-6 py-3.5 text-[15px] font-semibold transition-colors duration-200"
                      >
                        <span>Explore Products</span>
                      </Link>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Right Animated Division Showcase */}
                <div className="lg:col-span-6">
                  <AmbientFloat amplitude={7} duration={5.8}>
                    <DivisionVisual divisionId={detail.id} />
                  </AmbientFloat>
                </div>
              </div>

              {/* Floating 3-Stat Impact Bar */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: 0.1, ease: KYGON_EASE }}
                className="mt-12 sm:mt-14 mx-auto max-w-[1060px] rounded-[24px] bg-white px-6 py-6 sm:px-10 sm:py-7 shadow-[0_18px_50px_rgba(10,10,13,0.08)] border border-black/[0.05]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0">
                  {detail.metrics.map((metric, idx) => (
                    <div
                      key={metric.label}
                      className={`text-center px-4 ${
                        idx < detail.metrics.length - 1
                          ? "sm:border-r sm:border-black/10"
                          : ""
                      }`}
                    >
                      <div className="text-[30px] sm:text-[36px] font-extrabold leading-none text-[#D90416]">
                        <AnimatedCounter value={metric.value} />
                      </div>
                      <div className="mt-1.5 text-[13.5px] sm:text-[14.5px] font-semibold text-[#27272A]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* 6 Core Capabilities Grid matching Screenshot Theme */}
          <section className="relative z-10 py-14 sm:py-18 border-t border-black/[0.04] bg-[#FAFAFB]/60">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-[640px] mb-10">
                <ScrollReveal>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#FDECEC] px-3.5 py-1 text-[12px] font-bold uppercase tracking-wider text-[#D90416] mb-3">
                    Capabilities
                  </div>
                </ScrollReveal>
                <ScrollReveal delay={0.05}>
                  <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-tight text-[#0A0A0D]">
                    {detail.capabilitiesTitle}
                  </h2>
                </ScrollReveal>
                <ScrollReveal delay={0.1}>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-[#4B5563]">
                    {detail.capabilitiesSubtitle}
                  </p>
                </ScrollReveal>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {detail.capabilities.map((cap, idx) => {
                  const Icon = CAPABILITY_ICONS[cap.icon];
                  return (
                    <motion.article
                      key={cap.title}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.06,
                        ease: KYGON_EASE,
                      }}
                      className="group kygon-card kygon-card-hover rounded-[20px] p-6 flex flex-col justify-between gap-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#FDECEC] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                          <Icon
                            className="w-6 h-6 text-[#D90416]"
                            strokeWidth={2}
                          />
                        </div>
                        <span className="rounded-full bg-[#FDECEC] group-hover:bg-[#D90416] group-hover:text-white px-3 py-1 text-[11.5px] font-bold text-[#990310] transition-colors duration-200">
                          {cap.tag}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-[18.5px] font-bold text-[#0A0A0D] group-hover:text-[#D90416] transition-colors">
                          {cap.title}
                        </h3>
                        <p className="mt-2 text-[14px] leading-relaxed text-[#4B5563]">
                          {cap.description}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Interactive 4-Step Delivery Workflow */}
          <section className="relative z-10 py-14 sm:py-18 border-t border-black/[0.04] bg-white">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                  <ScrollReveal>
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F8] border border-black/[0.06] px-3.5 py-1 text-[12px] font-bold uppercase tracking-wider text-[#0A0A0D] mb-3">
                      <PulsingDot />
                      <span>Execution Process</span>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={0.05}>
                    <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-tight text-[#0A0A0D]">
                      {detail.processTitle}
                    </h2>
                  </ScrollReveal>
                </div>

                {/* Tech & Domain Stack Pills */}
                <ScrollReveal delay={0.1} className="flex flex-wrap gap-2 max-w-xl md:justify-end">
                  {detail.stackTags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ y: -2, scale: 1.04 }}
                      className="rounded-full border border-black/[0.07] bg-[#FAFAFB] hover:border-[#D90416]/40 hover:bg-[#FDECEC]/60 px-3.5 py-1.5 text-[12px] font-semibold text-[#27272A] transition-colors cursor-default"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </ScrollReveal>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {detail.processSteps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <motion.button
                      key={step.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.08,
                        ease: KYGON_EASE,
                      }}
                      whileHover={{ y: -4 }}
                      className={`relative text-left rounded-[20px] p-6 transition-all duration-300 cursor-pointer border ${
                        isActive
                          ? "bg-white border-[#D90416]/35 shadow-[0_20px_44px_rgba(217,4,22,0.12)]"
                          : "bg-[#FAFAFB] border-black/[0.06] hover:bg-white"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="workflow-active-bar"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                          className="absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-[#D90416]"
                        />
                      )}

                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-[13.5px] font-extrabold transition-colors ${
                            isActive
                              ? "bg-[#D90416] text-white shadow-[0_6px_16px_rgba(217,4,22,0.3)]"
                              : "bg-[#FDECEC] text-[#D90416]"
                          }`}
                        >
                          {step.step}
                        </span>
                        <CheckCircle2
                          className={`w-4 h-4 transition-colors ${
                            isActive ? "text-[#D90416]" : "text-black/15"
                          }`}
                        />
                      </div>

                      <h3 className="text-[17px] font-bold text-[#0A0A0D]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B5563]">
                        {step.description}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Solution Tracks & Deliverables */}
          <section className="relative z-10 py-14 sm:py-18 border-t border-black/[0.04] bg-[#FAFAFB]/60">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                <div>
                  <ScrollReveal>
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#FDECEC] px-3.5 py-1 text-[12px] font-bold uppercase tracking-wider text-[#D90416] mb-3">
                      Solution Tracks
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={0.05}>
                    <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight text-[#0A0A0D]">
                      Where {detail.title} Creates Impact
                    </h2>
                  </ScrollReveal>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {detail.deliverables.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: KYGON_EASE,
                    }}
                    className="group kygon-card kygon-card-hover rounded-[22px] p-6 flex flex-col justify-between gap-5"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[#FDECEC] px-3 py-1 text-[11.5px] font-bold text-[#D90416]">
                        {item.category}
                      </span>
                      <h3 className="mt-3.5 text-[19px] font-bold text-[#0A0A0D] group-hover:text-[#D90416] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#4B5563]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between gap-3">
                      <span className="text-[12.5px] font-bold text-[#0A0A0D]">
                        {item.outcome}
                      </span>
                      <button
                        type="button"
                        onClick={handleStartProject}
                        aria-label={`Inquire about ${item.title}`}
                        className="w-9 h-9 rounded-full bg-[#FDECEC] text-[#D90416] group-hover:bg-[#D90416] group-hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Dark CTA + Previous / Next Division Navigator */}
          <section className="relative z-10 py-14 sm:py-16 bg-white border-t border-black/[0.04]">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              {/* Signature Kygon Dark Charcoal Banner */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, ease: KYGON_EASE }}
                className="relative overflow-hidden rounded-[26px] bg-[#141417] text-white px-7 py-9 sm:px-12 sm:py-11 shadow-[0_22px_54px_rgba(10,10,13,0.16)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -bottom-16 w-80 h-56 rounded-full bg-gradient-to-tl from-[#D90416] via-[#D90416]/45 to-transparent blur-2xl opacity-70"
                />
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[12px] font-bold uppercase tracking-wider text-[#FF5A67]">
                      {detail.title}
                    </span>
                    <h2 className="mt-3 text-[26px] sm:text-[34px] font-extrabold tracking-tight leading-tight">
                      {detail.ctaTitle}
                    </h2>
                    <p className="mt-2 text-[15.5px] text-white/75 leading-relaxed">
                      {detail.ctaDescription}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleStartProject}
                    className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D90416] hover:bg-[#B80312] text-white px-7 py-3.5 text-[15px] font-bold shadow-[0_12px_28px_rgba(217,4,22,0.35)] transition-colors cursor-pointer"
                  >
                    <span>Start a Conversation</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>

              {/* Previous / Next Division Switcher Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Link
                  to={`/divisions/${prevDivision.id}`}
                  className="group kygon-card kygon-card-hover rounded-[20px] p-5 sm:p-6 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="shrink-0 w-10 h-10 rounded-full bg-[#FDECEC] text-[#D90416] group-hover:bg-[#D90416] group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#71717A]">
                        Previous Division
                      </div>
                      <div className="text-[17px] font-bold text-[#0A0A0D] group-hover:text-[#D90416] transition-colors truncate">
                        {prevDivision.title}
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 scale-90">
                    <DivisionIcon iconKey={prevDivision.iconKey} />
                  </div>
                </Link>

                <Link
                  to={`/divisions/${nextDivision.id}`}
                  className="group kygon-card kygon-card-hover rounded-[20px] p-5 sm:p-6 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="shrink-0 scale-90">
                      <DivisionIcon iconKey={nextDivision.iconKey} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#71717A]">
                        Next Division
                      </div>
                      <div className="text-[17px] font-bold text-[#0A0A0D] group-hover:text-[#D90416] transition-colors truncate">
                        {nextDivision.title}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 w-10 h-10 rounded-full bg-[#FDECEC] text-[#D90416] group-hover:bg-[#D90416] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            </div>
          </section>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
