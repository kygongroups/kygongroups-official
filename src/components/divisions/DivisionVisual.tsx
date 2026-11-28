import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  Film,
  Flame,
  Layers,
  Play,
  Rocket,
  ScanEye,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { DivisionItem } from "../../data/siteData";
import { KYGON_EASE } from "../MotionPrimitives";

interface DivisionVisualProps {
  divisionId: DivisionItem["id"];
}

export function DivisionVisual({ divisionId }: DivisionVisualProps) {
  switch (divisionId) {
    case "kygon-tech":
      return <TechVisual />;
    case "kygon-ai-labs":
      return <AiLabsVisual />;
    case "kygon-analytics":
      return <AnalyticsVisual />;
    case "kygon-media":
      return <MediaVisual />;
    case "kygon-innovation":
      return <InnovationVisual />;
    case "kygon-ventures":
      return <VenturesVisual />;
  }
}

function VisualShell({
  children,
  badge,
}: {
  children: React.ReactNode;
  badge: string;
}) {
  return (
    <div className="relative w-full max-w-[560px] mx-auto">
      {/* Ambient soft red glow behind card */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.06, 1], opacity: [0.42, 0.6, 0.42] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-[#D90416]/15 via-[#FDECEC] to-transparent blur-2xl pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: KYGON_EASE }}
        className="relative rounded-[26px] bg-white border border-black/[0.07] shadow-[0_24px_64px_rgba(10,10,13,0.1)] p-5 sm:p-6 overflow-hidden"
      >
        <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-black/[0.06]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D90416]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#0A0A0D]/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#0A0A0D]/10" />
          </div>
          <span className="rounded-full bg-[#FDECEC] px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[#D90416]">
            {badge}
          </span>
        </div>
        {children}
      </motion.div>
    </div>
  );
}

function TechVisual() {
  const codeLines = [
    { accent: true, label: "export async function deployPlatform()" },
    { accent: false, label: "const api = await KygonGateway.connect()" },
    { accent: false, label: "await verifySecurity({ zeroTrust: true })" },
    { accent: true, label: "return status: 200 // 14ms latency" },
  ];

  return (
    <VisualShell badge="Live Architecture">
      <div className="space-y-4">
        {/* Code window */}
        <div className="rounded-2xl bg-[#141417] text-white p-4 sm:p-5 space-y-3 shadow-inner">
          <div className="flex items-center justify-between text-[11.5px] text-white/60">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white/85">
              <Code2 className="w-3.5 h-3.5 text-[#D90416]" />
              core-engine.ts
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Healthy
            </span>
          </div>

          <div className="space-y-2.5 pt-1">
            {codeLines.map((line, i) => (
              <motion.div
                key={line.label}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.12, duration: 0.45, ease: KYGON_EASE }}
                className="flex items-center gap-3"
              >
                <span className="text-[11px] text-white/30 w-4 select-none">0{i + 1}</span>
                <div className="flex-1 rounded-lg bg-white/[0.05] px-3 py-1.5 font-mono text-[11.5px] sm:text-[12px] truncate">
                  <span className={line.accent ? "text-[#FF5A67]" : "text-white/85"}>
                    {line.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom metric cards */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Web & Cloud", val: "99.98%", icon: Layers },
            { label: "Mobile Sync", val: "14 ms", icon: Activity },
            { label: "CI/CD Build", val: "Passed", icon: CheckCircle2 },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 + idx * 0.1, duration: 0.4 }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-black/[0.06] bg-[#FAFAFB] p-3 text-center"
              >
                <Icon className="w-4 h-4 text-[#D90416] mx-auto mb-1.5" />
                <div className="text-[14px] font-extrabold text-[#0A0A0D]">{item.val}</div>
                <div className="text-[11px] text-[#52525B]">{item.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </VisualShell>
  );
}

function AiLabsVisual() {
  const nodes = [
    { cx: 55, cy: 48 },
    { cx: 55, cy: 112 },
    { cx: 55, cy: 176 },
    { cx: 180, cy: 36 },
    { cx: 180, cy: 90 },
    { cx: 180, cy: 144 },
    { cx: 180, cy: 194 },
    { cx: 305, cy: 80 },
    { cx: 305, cy: 148 },
  ];

  const links = [
    [0, 3],
    [0, 4],
    [1, 4],
    [1, 5],
    [2, 5],
    [2, 6],
    [3, 7],
    [4, 7],
    [4, 8],
    [5, 7],
    [5, 8],
    [6, 8],
  ];

  return (
    <VisualShell badge="Neural Inference">
      <div className="space-y-4">
        <div className="relative rounded-2xl bg-[#FAFAFB] border border-black/[0.06] p-4 overflow-hidden">
          {/* Scanning line */}
          <motion.div
            animate={{ y: [0, 175, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-4 top-3 h-[2px] bg-gradient-to-r from-transparent via-[#D90416]/70 to-transparent pointer-events-none"
          />

          <svg viewBox="0 0 360 220" className="w-full h-44 sm:h-48">
            {links.map(([a, b], idx) => (
              <motion.line
                key={`${a}-${b}`}
                x1={nodes[a].cx}
                y1={nodes[a].cy}
                x2={nodes[b].cx}
                y2={nodes[b].cy}
                stroke="#D90416"
                strokeOpacity={0.25}
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: idx * 0.05, ease: KYGON_EASE }}
              />
            ))}
            {nodes.map((node, idx) => (
              <motion.g
                key={`${node.cx}-${node.cy}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 + idx * 0.05, type: "spring", stiffness: 260, damping: 18 }}
              >
                <motion.circle
                  cx={node.cx}
                  cy={node.cy}
                  r="13"
                  fill="#FDECEC"
                  animate={{ r: [12, 15, 12] }}
                  transition={{
                    duration: 2.6,
                    delay: idx * 0.22,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <circle cx={node.cx} cy={node.cy} r="6.5" fill="#D90416" />
              </motion.g>
            ))}
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-black/[0.06] bg-white p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FDECEC] flex items-center justify-center shrink-0">
              <ScanEye className="w-4 h-4 text-[#D90416]" />
            </div>
            <div>
              <div className="text-[13px] font-extrabold text-[#0A0A0D]">Computer Vision</div>
              <div className="text-[11.5px] text-[#52525B]">98.4% confidence</div>
            </div>
          </div>
          <div className="rounded-2xl border border-black/[0.06] bg-white p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FDECEC] flex items-center justify-center shrink-0">
              <Cpu className="w-4 h-4 text-[#D90416]" />
            </div>
            <div>
              <div className="text-[13px] font-extrabold text-[#0A0A0D]">Auto Agents</div>
              <div className="text-[11.5px] text-[#52525B]">Active pipeline</div>
            </div>
          </div>
        </div>
      </div>
    </VisualShell>
  );
}

function AnalyticsVisual() {
  const bars = [42, 68, 54, 82, 74, 96, 88];

  return (
    <VisualShell badge="Real-Time Insights">
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-2xl bg-[#141417] text-white p-4">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-white/60 font-semibold">
              Performance Index
            </div>
            <div className="text-[26px] font-extrabold leading-tight mt-0.5">+38.4%</div>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D90416] px-3 py-1.5 text-[12px] font-bold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Live Stream</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAFAFB] border border-black/[0.06] p-4">
          <div className="flex items-end justify-between gap-2.5 h-36 px-2">
            {bars.map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full gap-2">
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.15 + idx * 0.08,
                    ease: KYGON_EASE,
                  }}
                  style={{ height: `${height}%`, originY: 1 }}
                  className={`w-full rounded-t-xl ${
                    idx === 5
                      ? "bg-[#D90416] shadow-[0_6px_18px_rgba(217,4,22,0.3)]"
                      : "bg-[#D90416]/25 hover:bg-[#D90416]/60 transition-colors"
                  }`}
                />
                <span className="text-[10.5px] font-semibold text-[#71717A]">D{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-[12px] font-semibold text-[#3F3F46] px-1">
          <span className="inline-flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-[#D90416]" />
            Telemetry Anomaly Check
          </span>
          <span className="text-[#D90416]">0 Issues</span>
        </div>
      </div>
    </VisualShell>
  );
}

function MediaVisual() {
  const waveHeights = [26, 52, 38, 76, 48, 86, 62, 40, 70, 50, 34, 60];

  return (
    <VisualShell badge="Creative Studio">
      <div className="space-y-4">
        <div className="relative rounded-2xl bg-gradient-to-br from-[#141417] via-[#1C1C21] to-[#2B090E] text-white p-5 overflow-hidden">
          <motion.div
            animate={{ x: ["-30%", "130%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
          />

          <div className="flex items-center justify-between mb-4">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-white/80">
              <Film className="w-4 h-4 text-[#D90416]" />
              Brand Launch Reel • 4K 60fps
            </div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-9 h-9 rounded-full bg-[#D90416] flex items-center justify-center shadow-[0_0_24px_rgba(217,4,22,0.55)]"
            >
              <Play className="w-4 h-4 fill-white text-white ml-0.5" />
            </motion.div>
          </div>

          {/* Animated waveform */}
          <div className="flex items-center justify-between gap-1.5 h-16">
            {waveHeights.map((h, idx) => (
              <motion.span
                key={idx}
                animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.55}%`] }}
                transition={{
                  duration: 1.6,
                  delay: idx * 0.08,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex-1 rounded-full bg-gradient-to-t from-[#D90416] to-[#FF6B76]"
              />
            ))}
          </div>
        </div>

        {/* Palette & Motion tokens */}
        <div className="grid grid-cols-4 gap-2.5">
          {[
            { name: "Crimson", hex: "#D90416", bg: "bg-[#D90416]" },
            { name: "Obsidian", hex: "#0A0A0D", bg: "bg-[#0A0A0D]" },
            { name: "Soft Rose", hex: "#FDECEC", bg: "bg-[#FDECEC] border border-black/10" },
            { name: "Pure", hex: "#FFFFFF", bg: "bg-white border border-black/10" },
          ].map((swatch) => (
            <motion.div
              key={swatch.name}
              whileHover={{ y: -3 }}
              className="rounded-xl border border-black/[0.06] bg-[#FAFAFB] p-2.5 text-center"
            >
              <div className={`w-full h-7 rounded-lg mb-1.5 ${swatch.bg}`} />
              <div className="text-[11px] font-bold text-[#0A0A0D]">{swatch.name}</div>
              <div className="text-[10px] text-[#71717A]">{swatch.hex}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </VisualShell>
  );
}

function InnovationVisual() {
  return (
    <VisualShell badge="R&D Prototype Lab">
      <div className="space-y-4">
        <div className="relative h-48 rounded-2xl bg-[#FAFAFB] border border-black/[0.06] flex items-center justify-center overflow-hidden">
          {/* Outer orbit */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="w-40 h-40 rounded-full border border-dashed border-[#D90416]/35 flex items-start justify-center"
          >
            <span className="-mt-1.5 w-3 h-3 rounded-full bg-[#D90416] shadow-[0_0_12px_rgba(217,4,22,0.7)]" />
          </motion.div>

          {/* Inner orbit */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            className="absolute w-24 h-24 rounded-full border border-[#0A0A0D]/15 flex items-end justify-center"
          >
            <span className="-mb-1.5 w-2.5 h-2.5 rounded-full bg-[#0A0A0D]" />
          </motion.div>

          {/* Core icon */}
          <motion.div
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-14 h-14 rounded-2xl bg-[#D90416] text-white flex items-center justify-center shadow-[0_12px_28px_rgba(217,4,22,0.35)]"
          >
            <Rocket className="w-6 h-6" />
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            { stage: "Sprint 01", title: "Ideate", icon: Sparkles },
            { stage: "Sprint 02", title: "Prototype", icon: Flame },
            { stage: "Sprint 03", title: "Validate", icon: CheckCircle2 },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                whileHover={{ y: -2 }}
                className="rounded-xl border border-black/[0.06] bg-white p-3 text-center"
              >
                <Icon className="w-4 h-4 text-[#D90416] mx-auto mb-1" />
                <div className="text-[10.5px] font-semibold text-[#71717A]">{item.stage}</div>
                <div className="text-[13px] font-bold text-[#0A0A0D]">{item.title}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </VisualShell>
  );
}

function VenturesVisual() {
  return (
    <VisualShell badge="Venture Ecosystem">
      <div className="space-y-4">
        <div className="rounded-2xl bg-[#FAFAFB] border border-black/[0.06] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[12px] font-bold text-[#0A0A0D] inline-flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-[#D90416]" />
              Venture Scale Trajectory
            </span>
            <span className="text-[11.5px] font-bold text-[#D90416]">Active Growth</span>
          </div>

          <svg viewBox="0 0 320 120" className="w-full h-28">
            <defs>
              <linearGradient id="ventureGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D90416" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#D90416" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 10 105 C 70 98, 120 75, 175 56 C 225 38, 265 24, 308 14 L 308 112 L 10 112 Z"
              fill="url(#ventureGrad)"
            />
            <motion.path
              d="M 10 105 C 70 98, 120 75, 175 56 C 225 38, 265 24, 308 14"
              fill="none"
              stroke="#D90416"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: KYGON_EASE }}
            />
            {[
              { x: 92, y: 84 },
              { x: 196, y: 49 },
              { x: 308, y: 14 },
            ].map((pt, i) => (
              <motion.circle
                key={i}
                cx={pt.x}
                cy={pt.y}
                r="5.5"
                fill="#FFFFFF"
                stroke="#D90416"
                strokeWidth="3"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + i * 0.2, type: "spring" }}
              />
            ))}
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-black/[0.06] bg-white p-3.5">
            <div className="text-[11px] font-semibold text-[#71717A]">Co-Creation</div>
            <div className="text-[15px] font-extrabold text-[#0A0A0D] mt-0.5">
              Tech + Strategy
            </div>
          </div>
          <div className="rounded-xl border border-black/[0.06] bg-white p-3.5">
            <div className="text-[11px] font-semibold text-[#71717A]">Ecosystem Reach</div>
            <div className="text-[15px] font-extrabold text-[#D90416] mt-0.5">
              50+ Partners
            </div>
          </div>
        </div>
      </div>
    </VisualShell>
  );
}
