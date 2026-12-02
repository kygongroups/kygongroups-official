import type { DivisionItem } from "./siteData";

export type CapabilityIconKey =
  | "code"
  | "globe"
  | "smartphone"
  | "gamepad"
  | "cloud"
  | "shield"
  | "workflow"
  | "brain"
  | "eye"
  | "bot"
  | "cpu"
  | "sparkles"
  | "database"
  | "chart"
  | "gauge"
  | "layers"
  | "target"
  | "trending"
  | "film"
  | "palette"
  | "megaphone"
  | "wand"
  | "video"
  | "compass"
  | "flask"
  | "rocket"
  | "lightbulb"
  | "gitbranch"
  | "handshake"
  | "briefcase"
  | "building"
  | "coins"
  | "network";

export interface DivisionCapability {
  title: string;
  description: string;
  tag: string;
  icon: CapabilityIconKey;
}

export interface DivisionProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface DivisionDeliverable {
  category: string;
  title: string;
  summary: string;
  outcome: string;
}

export interface DivisionDetail {
  id: DivisionItem["id"];
  iconKey: DivisionItem["iconKey"];
  badge: string;
  title: string;
  headlineLead: string;
  headlineAccent: string;
  summary: string;
  inquirySubject: string;
  metrics: { value: string; label: string }[];
  capabilitiesTitle: string;
  capabilitiesSubtitle: string;
  capabilities: DivisionCapability[];
  processTitle: string;
  processSteps: DivisionProcessStep[];
  stackTags: string[];
  deliverables: DivisionDeliverable[];
  ctaTitle: string;
  ctaDescription: string;
}

export const DIVISION_DETAILS: Record<DivisionItem["id"], DivisionDetail> = {
  "kygon-tech": {
    id: "kygon-tech",
    iconKey: "tech",
    badge: "KYGON TECH",
    title: "Kygon Tech",
    headlineLead: "Scalable Software,",
    headlineAccent: "Engineered for Growth.",
    summary:
      "End-to-end software, web platforms, mobile apps, and interactive games—developed and launched with clean architecture and high reliability for businesses, institutions, and players.",
    inquirySubject: "Kygon Tech — Software, Web & Mobile",
    metrics: [
      { value: "99.9%", label: "Target Platform Uptime" },
      { value: "40+", label: "Shipped Digital Systems" },
      { value: "2x", label: "Faster Release Cycles" },
    ],
    capabilitiesTitle: "Core Engineering Capabilities",
    capabilitiesSubtitle:
      "Full-lifecycle software engineering tailored to modern enterprise, campus, and startup ecosystems.",
    capabilities: [
      {
        title: "Custom Web Applications",
        description:
          "High-speed React, TypeScript, and modern full-stack portals crafted for clarity, accessibility, and conversion.",
        tag: "Web Platforms",
        icon: "globe",
      },
      {
        title: "Cross-Platform Mobile Apps",
        description:
          "Responsive iOS and Android experiences with offline resilience, real-time sync, and intuitive navigation.",
        tag: "iOS & Android",
        icon: "smartphone",
      },
      {
        title: "Enterprise APIs & Microservices",
        description:
          "Robust Node.js, Python, and cloud-native backends designed for security, modularity, and scale.",
        tag: "Backend Systems",
        icon: "code",
      },
      {
        title: "Cloud & DevOps Architecture",
        description:
          "Automated CI/CD pipelines, containerized deployments, and resilient infrastructure monitoring.",
        tag: "Cloud Native",
        icon: "cloud",
      },
      {
        title: "Security & Access Control",
        description:
          "Role-based authentication, encrypted data flows, and hardened compliance-ready architectures.",
        tag: "Zero Trust",
        icon: "shield",
      },
      {
        title: "Game Development & Launch",
        description:
          "Designing, engineering, and launching interactive 2D/3D mobile, web, and multiplayer games from concept to release.",
        tag: "Games & Launch",
        icon: "gamepad",
      },
    ],
    processTitle: "How Kygon Tech Delivers",
    processSteps: [
      {
        step: "01",
        title: "Discovery & Architecture",
        description:
          "We map user journeys, technical constraints, and domain workflows into a clear system blueprint.",
      },
      {
        step: "02",
        title: "UI/UX & Rapid Prototyping",
        description:
          "Interactive high-fidelity interfaces validate usability and performance before full engineering begins.",
      },
      {
        step: "03",
        title: "Agile Build & QA",
        description:
          "Iterative sprints backed by automated testing, code reviews, and continuous staging previews.",
      },
      {
        step: "04",
        title: "Launch & Ongoing Scale",
        description:
          "Zero-downtime rollouts, telemetry observability, and proactive feature evolution as you grow.",
      },
    ],
    stackTags: [
      "React & Next.js",
      "TypeScript",
      "Node.js",
      "Python & FastAPI",
      "Flutter / React Native",
      "Unity / Unreal / WebGL",
      "PostgreSQL",
      "Docker & Cloud",
      "REST & GraphQL",
    ],
    deliverables: [
      {
        category: "Institutional Portals",
        title: "Unified Campus & Operations Platforms",
        summary:
          "Centralized dashboards connecting students, faculty, transport, and administration in real time.",
        outcome: "Streamlined daily operations",
      },
      {
        category: "SaaS Products",
        title: "Multi-Tenant B2B Web Applications",
        summary:
          "Role-aware SaaS architectures with subscription billing, analytics, and automated onboarding.",
        outcome: "Built for rapid user adoption",
      },
      {
        category: "Game Development",
        title: "Original Games Built & Launched",
        summary:
          "Interactive web and mobile games engineered from core mechanics through store launch and live updates.",
        outcome: "Engaging player launches",
      },
    ],
    ctaTitle: "Ready to Engineer Your Next Platform?",
    ctaDescription:
      "Partner with Kygon Tech to turn complex business requirements into fast, dependable software.",
  },

  "kygon-ai-labs": {
    id: "kygon-ai-labs",
    iconKey: "ai",
    badge: "KYGON AI LABS",
    title: "Kygon AI Labs",
    headlineLead: "Intelligent Systems,",
    headlineAccent: "Built for Real-World Impact.",
    summary:
      "Applied AI, machine learning, computer vision, and intelligent automation pipelines that transform raw signals into decisive action across healthcare, sports, and enterprise.",
    inquirySubject: "Kygon AI Labs — AI/ML & Automation",
    metrics: [
      { value: "96%+", label: "Model Validation Precision" },
      { value: "15+", label: "Trained Domain Models" },
      { value: "24/7", label: "Autonomous Inference" },
    ],
    capabilitiesTitle: "AI & Automation Capabilities",
    capabilitiesSubtitle:
      "From research models to production inference pipelines optimized for accuracy, speed, and explainability.",
    capabilities: [
      {
        title: "Predictive Machine Learning",
        description:
          "Domain-tuned classification, forecasting, and anomaly detection models trained on structured and sequential data.",
        tag: "ML Pipelines",
        icon: "brain",
      },
      {
        title: "Computer Vision & Spatial AI",
        description:
          "Real-time object detection, posture tracking, optical inspection, and automated visual scoring.",
        tag: "Vision AI",
        icon: "eye",
      },
      {
        title: "Intelligent Agent Workflows",
        description:
          "LLM-powered assistants and multi-step workflow automation that eliminate repetitive manual triage.",
        tag: "Automation",
        icon: "bot",
      },
      {
        title: "Bioinformatics & Sequence AI",
        description:
          "Deep learning architectures analyzing genomic and biomedical sequences to surface early risk insights.",
        tag: "Sequence AI",
        icon: "cpu",
      },
      {
        title: "Model Optimization & Edge AI",
        description:
          "Quantized, low-latency inference engines capable of running smoothly on cloud GPUs or edge hardware.",
        tag: "Low Latency",
        icon: "sparkles",
      },
      {
        title: "Data Labeling & MLOps",
        description:
          "Versioned datasets, continuous drift monitoring, and automated retraining pipelines for lasting accuracy.",
        tag: "MLOps",
        icon: "database",
      },
    ],
    processTitle: "From Hypothesis to Production AI",
    processSteps: [
      {
        step: "01",
        title: "Data Audit & Feasibility",
        description:
          "Evaluate signal quality, privacy safeguards, and baseline metrics against concrete business KPIs.",
      },
      {
        step: "02",
        title: "Model Architecture & Training",
        description:
          "Experiment across neural, vision, and tabular architectures with rigorous cross-validation.",
      },
      {
        step: "03",
        title: "Evaluation & Safety Guardrails",
        description:
          "Stress-test edge cases, explainability outputs, and latency targets before real-world rollout.",
      },
      {
        step: "04",
        title: "API Deployment & Drift Watch",
        description:
          "Ship scalable inference APIs with live telemetry and continuous accuracy feedback loops.",
      },
    ],
    stackTags: [
      "PyTorch",
      "TensorFlow",
      "OpenCV",
      "Scikit-Learn",
      "Transformers & LLMs",
      "LangGraph / Agents",
      "ONNX Runtime",
      "FastAPI Serving",
    ],
    deliverables: [
      {
        category: "Healthcare & Genomics",
        title: "DNA & Clinical Pattern Intelligence",
        summary:
          "Sequence analysis models built to surface disease-linked genetic signatures.",
        outcome: "Faster research screening",
      },
      {
        category: "Sports & Motion",
        title: "Automated Match & Player Vision",
        summary:
          "Frame-by-frame biomechanical and trajectory analysis delivering instant coaching metrics.",
        outcome: "Objective performance clarity",
      },
      {
        category: "Enterprise Operations",
        title: "Document & Support Triage Copilots",
        summary:
          "Context-aware AI workflows routing inquiries, summarizing reports, and drafting responses.",
        outcome: "Hours saved per team daily",
      },
    ],
    ctaTitle: "Bring Applied AI Into Your Workflow",
    ctaDescription:
      "Collaborate with Kygon AI Labs to build custom models and automation tailored to your data.",
  },

  "kygon-analytics": {
    id: "kygon-analytics",
    iconKey: "analytics",
    badge: "KYGON ANALYTICS",
    title: "Kygon Analytics",
    headlineLead: "Turn Raw Data Into",
    headlineAccent: "Decisive Advantage.",
    summary:
      "Interactive intelligence platforms, telemetry pipelines, and performance analytics engineered to give teams crystal-clear visibility across operations, sports, and markets.",
    inquirySubject: "Kygon Analytics — Data & Insights",
    metrics: [
      { value: "10M+", label: "Events Processed Monthly" },
      { value: "100%", label: "Real-Time Visibility" },
      { value: "360°", label: "Unified KPI Reporting" },
    ],
    capabilitiesTitle: "Data & Intelligence Capabilities",
    capabilitiesSubtitle:
      "Transform fragmented spreadsheets and logs into live decision engines everyone on your team can trust.",
    capabilities: [
      {
        title: "Executive & Live Dashboards",
        description:
          "Clean, interactive reporting surfaces with drill-down filtering, cohort views, and instant exports.",
        tag: "BI Dashboards",
        icon: "chart",
      },
      {
        title: "Performance Telemetry Engines",
        description:
          "High-frequency tracking systems capturing athlete, fleet, and operational metrics in real time.",
        tag: "Live Telemetry",
        icon: "gauge",
      },
      {
        title: "ETL & Data Warehousing",
        description:
          "Automated ingestion pipelines unifying databases, APIs, and IoT streams into one reliable source.",
        tag: "Data Pipelines",
        icon: "database",
      },
      {
        title: "Predictive Trend Modeling",
        description:
          "Statistical forecasting and scenario modeling to anticipate demand, churn, and resource bottlenecks.",
        tag: "Forecasting",
        icon: "trending",
      },
      {
        title: "Sports Performance Intelligence",
        description:
          "Granular player, match, and tactical analytics powering platforms like Kygon's CPI suite.",
        tag: "Sports Tech",
        icon: "target",
      },
      {
        title: "Custom Metric Governance",
        description:
          "Standardized KPI definitions and audit trails so leadership and operations read the exact same numbers.",
        tag: "Data Clarity",
        icon: "layers",
      },
    ],
    processTitle: "The Analytics Blueprint",
    processSteps: [
      {
        step: "01",
        title: "KPI & Signal Mapping",
        description:
          "Align business questions with the exact operational events and metrics that drive outcomes.",
      },
      {
        step: "02",
        title: "Pipeline Ingestion & Modeling",
        description:
          "Clean, normalize, and structure multi-source data into query-optimized analytical schemas.",
      },
      {
        step: "03",
        title: "Interactive Visualization",
        description:
          "Design intuitive charts, scorecards, and alert thresholds tailored to each decision maker.",
      },
      {
        step: "04",
        title: "Automated Insights & Alerts",
        description:
          "Deliver scheduled digests and anomaly notifications directly into your daily workflow.",
      },
    ],
    stackTags: [
      "PostgreSQL & ClickHouse",
      "Python Pandas / Polars",
      "Apache Kafka",
      "dbt Modeling",
      "Interactive Charts",
      "Real-Time WebSockets",
      "Automated Reporting",
      "Telemetry APIs",
    ],
    deliverables: [
      {
        category: "Sports Intelligence",
        title: "CPI Player & Team Analytics",
        summary:
          "Strike-rate heatmaps, consistency indices, and match-up intelligence for academies and clubs.",
        outcome: "Data-backed selection & coaching",
      },
      {
        category: "Smart Mobility",
        title: "Fleet Utilization & Route Analytics",
        summary:
          "On-time performance, idle reduction, and charger demand analytics across transport networks.",
        outcome: "Lower operational overhead",
      },
      {
        category: "Enterprise Growth",
        title: "Revenue & Retention Command Center",
        summary:
          "Unified funnel conversion, cohort health, and unit-economics tracking for leadership teams.",
        outcome: "Faster strategic decisions",
      },
    ],
    ctaTitle: "Unlock Clarity Across Every Metric",
    ctaDescription:
      "Work with Kygon Analytics to build dashboards and data pipelines that power smarter moves.",
  },

  "kygon-media": {
    id: "kygon-media",
    iconKey: "media",
    badge: "KYGON MEDIA",
    title: "Kygon Media",
    headlineLead: "Bold Storytelling,",
    headlineAccent: "Crafted to Stand Out.",
    summary:
      "Digital media, brand identity systems, motion graphics, and creative production that give technology brands and modern ventures an unmistakable visual presence.",
    inquirySubject: "Kygon Media — Branding & Creative",
    metrics: [
      { value: "50+", label: "Brand & Campaign Assets" },
      { value: "4K", label: "Studio Motion Production" },
      { value: "360°", label: "Visual Identity Systems" },
    ],
    capabilitiesTitle: "Creative & Production Capabilities",
    capabilitiesSubtitle:
      "Strategic brand architecture paired with high-craft visual design, motion, and digital storytelling.",
    capabilities: [
      {
        title: "Brand Identity & Visual Systems",
        description:
          "Logos, typography, color architecture, and comprehensive brand guidelines built for digital scale.",
        tag: "Brand Design",
        icon: "palette",
      },
      {
        title: "Motion Graphics & Launch Trailers",
        description:
          "Crisp 2D/3D explainer animations, game launch trailers, and UI showcase films that command attention.",
        tag: "Motion Studio",
        icon: "film",
      },
      {
        title: "Digital Campaign Production",
        description:
          "Social-first creative kits, pitch visuals, and multi-channel launch assets tailored for engagement.",
        tag: "Campaigns",
        icon: "megaphone",
      },
      {
        title: "UI Visual Direction",
        description:
          "Custom iconography, 3D glass visuals, and interactive art direction for flagship web experiences.",
        tag: "Art Direction",
        icon: "wand",
      },
      {
        title: "Video Editing & Post-Production",
        description:
          "Color grading, sound design, and narrative pacing for brand stories, events, and founder features.",
        tag: "Post-Production",
        icon: "video",
      },
      {
        title: "Content Strategy & Narrative",
        description:
          "Clear product positioning and visual storytelling frameworks that make complex tech relatable.",
        tag: "Storytelling",
        icon: "sparkles",
      },
    ],
    processTitle: "Our Creative Production Flow",
    processSteps: [
      {
        step: "01",
        title: "Brand Discovery & Tone",
        description:
          "Uncover your audience mindset, competitive positioning, and distinct visual voice.",
      },
      {
        step: "02",
        title: "Concept Boards & Storyboards",
        description:
          "Explore style frames, motion tests, and layout systems before committing to full production.",
      },
      {
        step: "03",
        title: "Design & Motion Craft",
        description:
          "Produce high-resolution brand kits, vector systems, and frame-accurate animated stories.",
      },
      {
        step: "04",
        title: "Multi-Format Delivery",
        description:
          "Export ready-to-publish assets optimized for web, social, stage screens, and print.",
      },
    ],
    stackTags: [
      "Brand Systems",
      "Motion Design",
      "Figma & Vector Craft",
      "Product Launch Films",
      "3D Glass Aesthetics",
      "Social Creative Kits",
      "Pitch Decks",
      "Sound & Color",
    ],
    deliverables: [
      {
        category: "Tech Launches",
        title: "Product Reveal & Interactive Demos",
        summary:
          "Sleek product launch films and animated UI walkthroughs built to convert early adopters.",
        outcome: "Memorable first impressions",
      },
      {
        category: "Identity Refresh",
        title: "Complete Digital Brand Playbook",
        summary:
          "Cohesive typography, crimson-accented visual language, and reusable component art direction.",
        outcome: "Consistent cross-channel presence",
      },
      {
        category: "Growth Campaigns",
        title: "High-Impact Social & Event Visuals",
        summary:
          "Modular campaign templates and dynamic short-form reels engineered for reach and recall.",
        outcome: "Higher audience engagement",
      },
    ],
    ctaTitle: "Give Your Brand an Unmistakable Voice",
    ctaDescription:
      "Partner with Kygon Media for sharp visual identity, motion craft, and creative direction.",
  },

  "kygon-innovation": {
    id: "kygon-innovation",
    iconKey: "innovation",
    badge: "KYGON INNOVATION",
    title: "Kygon Innovation",
    headlineLead: "From Bold Prototypes to",
    headlineAccent: "Next-Gen Products.",
    summary:
      "Dedicated R&D, rapid hardware-software prototyping, and experimental product engineering turning emerging ideas into market-ready breakthroughs.",
    inquirySubject: "Kygon Innovation — R&D & Prototypes",
    metrics: [
      { value: "14", label: "Days to Working Prototype" },
      { value: "10+", label: "R&D Product Incubations" },
      { value: "100%", label: "IP & Patent-Ready Focus" },
    ],
    capabilitiesTitle: "R&D & Prototyping Capabilities",
    capabilitiesSubtitle:
      "A high-velocity sandbox bridging emerging technologies, IoT hardware, and next-generation software.",
    capabilities: [
      {
        title: "Rapid Proof-of-Concept Sprints",
        description:
          "Validate bold product hypotheses in weeks with functional, testable prototypes instead of slide decks.",
        tag: "Rapid R&D",
        icon: "rocket",
      },
      {
        title: "IoT & Connected Hardware Systems",
        description:
          "Sensor telemetry, GPS tracking, and QR-controlled smart hardware integrations built for field scale.",
        tag: "Smart IoT",
        icon: "cpu",
      },
      {
        title: "Emerging Tech Exploration",
        description:
          "Applied research across spatial UI, generative workflows, and next-gen human-computer interaction.",
        tag: "Frontier Tech",
        icon: "compass",
      },
      {
        title: "Experimental Product & Game Lab",
        description:
          "Testing new game prototypes, gamified mechanics, and novel interactive consumer experiences.",
        tag: "Game & R&D Lab",
        icon: "flask",
      },
      {
        title: "Technical Feasibility & Architecture",
        description:
          "De-risking ambitious builds through benchmark testing, cost modeling, and prototype validation.",
        tag: "Validation",
        icon: "lightbulb",
      },
      {
        title: "MVP-to-Product Incubation",
        description:
          "Seamless handoff from validated lab prototype into full-scale production under Kygon's ecosystem.",
        tag: "Incubation",
        icon: "gitbranch",
      },
    ],
    processTitle: "The Innovation Sprint Cycle",
    processSteps: [
      {
        step: "01",
        title: "Challenge Framing",
        description:
          "Isolate the core technical unknown or user friction worth solving first.",
      },
      {
        step: "02",
        title: "Lab Experimentation",
        description:
          "Combine APIs, sensors, AI models, and interface experiments in tight 48-hour iterations.",
      },
      {
        step: "03",
        title: "Field & User Testing",
        description:
          "Put live prototypes in front of real users to measure clarity, reliability, and excitement.",
      },
      {
        step: "04",
        title: "Production Graduation",
        description:
          "Harden winning prototypes into standalone Kygon products or enterprise deployments.",
      },
    ],
    stackTags: [
      "Rapid Prototyping",
      "IoT & Telemetry",
      "Edge Sensors",
      "Gamification Engines",
      "EV & Smart Mobility",
      "Interactive WebGL",
      "Hardware-Software Bridge",
      "MVP Incubation",
    ],
    deliverables: [
      {
        category: "Smart Mobility",
        title: "EV Charging & Live Transit Prototypes",
        summary:
          "Lab-incubated systems that evolved into Halt and Charge and Kygon BusTrack.",
        outcome: "Proven real-world adoption",
      },
      {
        category: "EdTech & Gaming",
        title: "Gamified Competitive Coding Mechanics",
        summary:
          "Real-time battle rooms and live leaderboard architectures powering CodeClash.",
        outcome: "High student engagement",
      },
      {
        category: "Enterprise R&D",
        title: "Custom Innovation Pilot Programs",
        summary:
          "Dedicated innovation sprints helping partner organizations test new digital business lines.",
        outcome: "De-risked R&D investment",
      },
    ],
    ctaTitle: "Have an Ambitious Idea Worth Prototyping?",
    ctaDescription:
      "Team up with Kygon Innovation to test, build, and validate the next breakthrough.",
  },

  "kygon-ventures": {
    id: "kygon-ventures",
    iconKey: "ventures",
    badge: "KYGON VENTURES",
    title: "Kygon Ventures",
    headlineLead: "Scalable Ideas,",
    headlineAccent: "Strategic Partnerships.",
    summary:
      "Venture building, strategic co-creation, and scalable business initiatives that unite Kygon's engineering power with visionary founders and institutional partners.",
    inquirySubject: "Kygon Ventures — Partnerships",
    metrics: [
      { value: "6+", label: "Active Venture Verticals" },
      { value: "50+", label: "Partner & Client Network" },
      { value: "10x", label: "Shared Ecosystem Leverage" },
    ],
    capabilitiesTitle: "Venture & Partnership Pillars",
    capabilitiesSubtitle:
      "Structured collaboration models designed to take high-potential initiatives from concept to sustainable scale.",
    capabilities: [
      {
        title: "Co-Creation & Venture Building",
        description:
          "Partnering with domain experts to design, build, and launch new technology-first businesses.",
        tag: "Venture Studio",
        icon: "briefcase",
      },
      {
        title: "Strategic Institutional Alliances",
        description:
          "Long-term collaborations with universities, enterprises, and industry ecosystems across India and beyond.",
        tag: "Alliances",
        icon: "handshake",
      },
      {
        title: "Product Commercialization",
        description:
          "Turning internal R&D breakthroughs and intellectual property into market-ready commercial products.",
        tag: "Go-To-Market",
        icon: "trending",
      },
      {
        title: "Shared Engineering & Design Pods",
        description:
          "Giving emerging ventures immediate access to Kygon Tech, AI Labs, Analytics, and Media teams.",
        tag: "Ecosystem",
        icon: "network",
      },
      {
        title: "Scalable Business Modeling",
        description:
          "Refining unit economics, SaaS pricing models, and distribution channels for sustainable growth.",
        tag: "Growth Strategy",
        icon: "coins",
      },
      {
        title: "Enterprise Expansion Support",
        description:
          "Helping partner solutions scale from pilot deployments to multi-region institutional adoption.",
        tag: "Scale-Up",
        icon: "building",
      },
    ],
    processTitle: "How Venture Partnerships Work",
    processSteps: [
      {
        step: "01",
        title: "Opportunity Alignment",
        description:
          "Evaluate market gap, domain advantage, and how Kygon's capabilities multiply execution speed.",
      },
      {
        step: "02",
        title: "Venture Blueprint",
        description:
          "Define roadmap, ownership model, go-to-market milestones, and shared success metrics.",
      },
      {
        step: "03",
        title: "Build & Pilot Launch",
        description:
          "Deploy cross-division engineering and brand teams to ship an initial market-ready release.",
      },
      {
        step: "04",
        title: "Scale & Ecosystem Growth",
        description:
          "Expand distribution, onboard institutional partners, and compound long-term enterprise value.",
      },
    ],
    stackTags: [
      "Venture Co-Creation",
      "B2B Partnerships",
      "Go-To-Market",
      "Institutional Rollouts",
      "Product Spinouts",
      "Tech-for-Equity / JV",
      "Ecosystem Growth",
      "Strategic Advisory",
    ],
    deliverables: [
      {
        category: "Mobility & CleanTech",
        title: "Halt and Charge Network Expansion",
        summary:
          "Partnering with station hosts and fleet operators to scale QR-enabled EV charging access.",
        outcome: "Expanding clean mobility footprint",
      },
      {
        category: "Campus & EdTech",
        title: "Multi-Institution Platform Alliances",
        summary:
          "Joint rollouts connecting colleges with smart transit tracking and competitive coding ecosystems.",
        outcome: "High-trust institutional network",
      },
      {
        category: "Founder Co-Builds",
        title: "New Venture Spinouts",
        summary:
          "Supporting high-conviction domain founders with full technical, AI, and brand execution.",
        outcome: "Faster path to market fit",
      },
    ],
    ctaTitle: "Let’s Build a Venture Together",
    ctaDescription:
      "Connect with Kygon Ventures to explore co-creation, strategic partnerships, or new market initiatives.",
  },
};
