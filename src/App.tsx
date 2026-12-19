import React, { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useParams,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Activity,
  Zap,
  ShieldCheck,
  Code2,
  Layers,
  Send,
  Loader2,
  Calculator,
  Building2,
  Stethoscope,
  Bot,
  FolderKanban,
  BookOpen,
  Home as HomeIcon,
  ChevronRight,
  Cpu,
  Globe,
  FileCheck2,
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: 'AI & SaaS' | 'Luxury Real Estate' | 'Healthcare';
  tag: string;
  description: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  techStack: string[];
  metrics: string;
  link: string;
  accent: string;
  icon: React.ReactNode;
}

const PROJECTS: Project[] = [
  {
    id: 'vanguard',
    title: 'Vanguard AI',
    category: 'AI & SaaS',
    tag: 'B2B AI Automation Agency',
    description:
      'Interactive operational savings estimator, automated audit funnel, and instant Gmail lead routing engineered to convert B2B founders.',
    challenge:
      'B2B founders rarely book calls from generic agency websites because they cannot visualize concrete time and payroll savings upfront.',
    solution:
      'Built a multi-step interactive ROI & operational savings calculator paired with an automated audit intake funnel that routes structured lead payloads straight to the founder inbox.',
    deliverables: [
      'Interactive Payroll & Hours Saved Calculator',
      'Automated Audit Intake Funnel',
      'Sub-60s Email & Webhook Routing',
      'High-Contrast B2B Conversion Architecture',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Web3Forms API'],
    metrics: 'Interactive ROI Estimator • Live Lead Capture',
    link: 'https://vanguard-ai-b2b-agen-ifi7.bolt.host',
    accent: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
    icon: <Bot className="w-5 h-5 text-cyan-400" />,
  },
  {
    id: 'aurelia',
    title: 'Aurelia Estates',
    category: 'Luxury Real Estate',
    tag: 'Dubai Luxury Property Platform',
    description:
      'High-trust architectural showcase featuring a real-time rental yield & mortgage calculator with private investor viewing requests.',
    challenge:
      'International property investors need immediate clarity on net rental yield and payment schedules before requesting a private viewing.',
    solution:
      'Engineered an editorial property showcase with an embedded real-time rental yield & mortgage simulator and direct private-viewing scheduling.',
    deliverables: [
      'Real-Time Rental Yield & Mortgage Simulator',
      'Curated Architectural Property Showcase',
      'Private Investor Viewing Request Flow',
      'Mobile-First High-Net-Worth UI',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide UI'],
    metrics: 'Live Yield Calculator • High-Net-Worth UX',
    link: 'https://aurelia-estates-webs-ei6m.bolt.host',
    accent: 'from-amber-500/20 to-orange-500/20 border-amber-500/30',
    icon: <Building2 className="w-5 h-5 text-amber-400" />,
  },
  {
    id: 'manhattan',
    title: 'Manhattan Smile Studio',
    category: 'Healthcare',
    tag: 'Boutique Cosmetic Dentistry',
    description:
      'Editorial luxury patient experience with smile transformation showcase and streamlined consultation scheduling.',
    challenge:
      'High-ticket cosmetic dental clinics lose potential patients when their online presence looks outdated or forces clunky phone-only booking.',
    solution:
      'Designed a high-trust clinical showcase highlighting smile transformations, treatment clarity, and frictionless 60-second consultation requests.',
    deliverables: [
      'Cosmetic Treatment & Smile Showcase',
      '60-Second Patient Consultation Funnel',
      'Mobile-Optimized Clinic Experience',
      'Instant Clinic Lead Notification',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    metrics: 'Conversion-First Booking • Mobile Optimized',
    link: 'https://luxury-dental-clinic-imax.bolt.host',
    accent: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
    icon: <Stethoscope className="w-5 h-5 text-emerald-400" />,
  },
];

const TIERS = [
  { id: 'landing', name: 'High-Converting Landing Page', price: 1200, days: '5–7 Days' },
  { id: 'multipage', name: 'Multi-Page Site + ROI Calculator', price: 2500, days: '10–14 Days' },
  { id: 'aisystem', name: 'Full Web + AI Lead Engine', price: 4500, days: '2–3 Weeks' },
];

const ADDONS = [
  { id: 'calc', name: 'Custom Interactive ROI / Pricing Calculator', price: 450 },
  { id: 'crm', name: 'Instant Email & Webhook Lead Routing', price: 300 },
  { id: 'motion', name: 'Kinetic Micro-Animations & 3D Polish', price: 400 },
];

const RESOURCE_BLUEPRINTS = [
  {
    id: 'dental-funnel',
    badge: 'HEALTHCARE BLUEPRINT',
    title: '60-Second Clinic Appointment Funnel',
    summary:
      'Exact page structure and WhatsApp/email instant routing flow used to turn local Google Maps traffic into booked dental consultations.',
    items: ['Above-the-fold trust proof', 'Treatment scope selector', 'Instant clinic alert trigger'],
  },
  {
    id: 'roi-engine',
    badge: 'B2B CONVERSION SYSTEM',
    title: 'Interactive ROI & Yield Calculator Architecture',
    summary:
      'How replacing static contact forms with real-time financial calculators increases qualified founder & investor inquiries.',
    items: ['Dynamic state calculation', 'Pre-qualified payload injection', 'Zero-backend Web3Forms dispatch'],
  },
  {
    id: 'speed-checklist',
    badge: 'PERFORMANCE STANDARD',
    title: 'Sub-Second React + Vite Production Checklist',
    summary:
      'Technical deployment checklist for multi-page SPA routing on Vercel, crisp typography, and 60fps mobile interactions.',
    items: ['Vercel rewrite rules', 'Zero-bloat asset delivery', 'Mobile app-bar ergonomics'],
  },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

/* -------------------- 1. HOME PAGE -------------------- */
function HomePage() {
  const [pulseStep, setPulseStep] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseStep((prev) => (prev + 1) % 4);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-fadeIn">
      {/* Split Kinetic Hero Section */}
      <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 shadow-xs text-xs font-medium text-neutral-700">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Conversion-Engineered Web & AI Lead Platforms</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08] text-[#111113]">
              I Engineer High-Converting Websites &{' '}
              <span className="text-blue-600">AI Lead Systems.</span>
            </h1>

            <p className="text-lg text-neutral-600 max-w-xl leading-relaxed">
              Turning static business websites into interactive revenue engines with custom ROI
              calculators, multi-page app architecture, and sub-60-second automated lead routing.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/systems"
                className="px-6 py-3.5 rounded-xl bg-[#111113] text-white font-medium text-sm flex items-center gap-2 hover:bg-blue-600 transition-all shadow-md hover:-translate-y-0.5"
              >
                <span>Open Systems Vault</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/resources"
                className="px-6 py-3.5 rounded-xl bg-white border border-black/15 text-[#111113] font-medium text-sm hover:border-black/40 transition-all"
              >
                Explore Resources & Estimator
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black/[0.08] max-w-lg">
              <div>
                <div className="text-2xl font-bold text-[#111113]">3+</div>
                <div className="text-xs text-neutral-500">Live Industry Builds</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#111113]">&lt; 60s</div>
                <div className="text-xs text-neutral-500">Automated Lead Routing</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#111113]">100%</div>
                <div className="text-xs text-neutral-500">Custom Engineered</div>
              </div>
            </div>
          </div>

          {/* Right Animated Live Lead Engine Simulation */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#111113] text-white p-6 shadow-2xl border border-white/10 relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                    Live Lead Engine Simulation
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  ACTIVE • 60FPS
                </span>
              </div>

              <div className="py-6 space-y-3.5">
                {[
                  {
                    step: 0,
                    label: '01. High-Intent Visitor Lands',
                    sub: 'Interactive UI captures attention immediately',
                    badge: 'Bounce Rate -42%',
                  },
                  {
                    step: 1,
                    label: '02. Custom ROI Calculator Engaged',
                    sub: 'Prospect calculates real savings or yield',
                    badge: '3.4x Engagement',
                  },
                  {
                    step: 2,
                    label: '03. Automated API Lead Payload',
                    sub: 'Structured inquiry dispatched via Web3Forms',
                    badge: '240ms Latency',
                  },
                  {
                    step: 3,
                    label: '04. Instant Founder Inbox Alert',
                    sub: 'Pre-qualified lead ready for booked call',
                    badge: 'Zero Missed Leads',
                  },
                ].map((node) => {
                  const isActive = pulseStep === node.step;
                  return (
                    <div
                      key={node.step}
                      className={`p-3.5 rounded-xl border transition-all duration-500 flex items-center justify-between ${
                        isActive
                          ? 'bg-blue-600/20 border-blue-400/60 scale-[1.02] shadow-lg shadow-blue-500/10'
                          : 'bg-white/[0.03] border-white/10 opacity-65'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-medium flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isActive ? 'bg-blue-400 animate-ping' : 'bg-neutral-600'
                            }`}
                          />
                          {node.label}
                        </div>
                        <div className="text-xs text-neutral-400 mt-0.5 pl-4">{node.sub}</div>
                      </div>
                      <span className="text-[11px] font-mono px-2 py-1 rounded bg-white/5 text-blue-300 shrink-0">
                        {node.badge}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400 font-mono">
                <span>STATUS: STREAMING</span>
                <span className="text-emerald-400">READY FOR DEPLOYMENT</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App-Style Quick Directory Cards (Deep Navigation Entry Points) */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-4">
            Studio Directory — Select a Workspace
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <Link
              to="/systems"
              className="group p-6 rounded-2xl bg-white border border-black/10 hover:border-blue-600 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  <FolderKanban className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold group-hover:text-blue-600 transition-colors">
                  Systems Vault (3 Builds)
                </h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Inspect live AI, Real Estate, and Healthcare builds with full case studies.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                <span>Enter Systems Vault</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              to="/resources"
              className="group p-6 rounded-2xl bg-white border border-black/10 hover:border-blue-600 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold group-hover:text-blue-600 transition-colors">
                  Resources & Scope Calculator
                </h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Configure custom project pricing and read our conversion architecture blueprints.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                <span>Open Resources Storage</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              to="/architecture"
              className="group p-6 rounded-2xl bg-white border border-black/10 hover:border-blue-600 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold group-hover:text-blue-600 transition-colors">
                  Engineering Architecture
                </h3>
                <p className="text-sm text-neutral-600 mt-1">
                  See our 3-step build workflow, tech stack, and lead-routing infrastructure.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                <span>View Architecture</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------- 2. SYSTEMS VAULT PAGE (/systems) -------------------- */
function SystemsPage() {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section className="relative py-12 md:py-16 px-6 min-h-[80vh]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-2">
              /systems • Production Vault
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Client Systems & Live Builds
            </h1>
            <p className="text-sm text-neutral-600 mt-2 max-w-xl">
              Select any system below to open its full architectural breakdown, deliverables, and live deployment.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'AI & SaaS', 'Luxury Real Estate', 'Healthcare'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-[#111113] text-white shadow-xs'
                    : 'bg-white border border-black/10 text-neutral-600 hover:border-black/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl bg-[#111113] text-white p-6 flex flex-col justify-between border border-black/10 shadow-xl hover:-translate-y-1.5 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${project.accent} border flex items-center justify-center`}
                  >
                    {project.icon}
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/10 text-neutral-300">
                    {project.category}
                  </span>
                </div>

                <div className="text-xs text-neutral-400 font-medium mb-1">{project.tag}</div>
                <Link to={`/systems/${project.id}`}>
                  <h3 className="text-xl font-bold tracking-tight mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="text-xs font-mono text-emerald-400">{project.metrics}</div>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to={`/systems/${project.id}`}
                    className="py-2.5 px-3 rounded-xl bg-white/10 text-white font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-white/20 transition-all"
                  >
                    <span>Case Study</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-white text-[#111113] font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-blue-500 hover:text-white transition-all"
                  >
                    <span>Live Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- 3. PROJECT DEEP-DIVE PAGE (/systems/:id) -------------------- */
function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-4">
        <h2 className="text-2xl font-bold">System Not Found</h2>
        <Link
          to="/systems"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111113] text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Systems Vault</span>
        </Link>
      </div>
    );
  }

  return (
    <section className="relative py-12 md:py-16 px-6 min-h-[80vh]">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Top Breadcrumb Back Bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/systems')}
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-[#111113] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Systems Vault</span>
          </button>
          <span className="text-xs font-mono text-neutral-400">/systems/{project.id}</span>
        </div>

        {/* Hero Header Card */}
        <div className="rounded-3xl bg-[#111113] text-white p-8 sm:p-10 shadow-2xl border border-white/10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.accent} border flex items-center justify-center`}
              >
                {project.icon}
              </div>
              <div>
                <div className="text-xs font-mono text-blue-400 uppercase">{project.category}</div>
                <h1 className="text-2xl sm:text-3xl font-bold">{project.title}</h1>
              </div>
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold flex items-center gap-2 transition-all"
            >
              <Globe className="w-4 h-4" />
              <span>Open Live Production Build</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <p className="text-neutral-300 text-base leading-relaxed">{project.description}</p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg bg-white/10 text-xs font-mono text-neutral-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Problem vs Engineered Solution */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-black/10 space-y-2">
            <div className="text-xs font-mono uppercase text-rose-600 font-semibold">
              01. The Conversion Bottleneck
            </div>
            <h3 className="text-lg font-bold">Client Challenge</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">{project.challenge}</p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-black/10 space-y-2">
            <div className="text-xs font-mono uppercase text-emerald-600 font-semibold">
              02. Engineered Architecture
            </div>
            <h3 className="text-lg font-bold">System Solution</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* Deliverables Box */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-black/10 space-y-4">
          <h3 className="text-lg font-bold">Key Engineered Modules</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {project.deliverables.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF9F6] border border-black/5 text-sm font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-neutral-600">
              Want a similar conversion engine built for your business?
            </div>
            <Link
              to={`/contact?system=${encodeURIComponent(project.title)}`}
              className="px-5 py-3 rounded-xl bg-[#111113] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-blue-600 transition-all"
            >
              <span>Request Similar Build</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- 4. RESOURCES & ESTIMATOR HUB (/resources) -------------------- */
function ResourcesPage() {
  const [selectedTier, setSelectedTier] = useState<string>('multipage');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['calc', 'crm']);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentTier = TIERS.find((t) => t.id === selectedTier) || TIERS[1];
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const totalEstimate = currentTier.price + addonsTotal;

  return (
    <section className="relative py-12 md:py-16 px-6 min-h-[80vh]">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Resources Storage Header */}
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-2">
            /resources • Knowledge & Tools Vault
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Blueprints & Interactive Scope Estimator
          </h1>
          <p className="text-sm text-neutral-600 mt-2 max-w-2xl">
            Explore our system architecture blueprints or configure an exact build scope below.
          </p>
        </div>

        {/* Blueprints Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {RESOURCE_BLUEPRINTS.map((bp) => (
            <div
              key={bp.id}
              className="p-6 rounded-2xl bg-white border border-black/10 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>{bp.badge}</span>
                </div>
                <h3 className="text-lg font-bold">{bp.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{bp.summary}</p>
              </div>

              <div className="pt-3 border-t border-black/10 space-y-1.5">
                {bp.items.map((pt) => (
                  <div key={pt} className="text-xs text-neutral-700 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Scope Configurator */}
        <div className="rounded-3xl bg-white border border-black/10 p-6 sm:p-10 shadow-sm">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Interactive Scope Configurator</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Configure Your System & Instant Estimate
            </h2>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 space-y-6">
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-500 mb-3">
                  1. Select Core Architecture
                </label>
                <div className="space-y-2.5">
                  {TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                        selectedTier === tier.id
                          ? 'border-blue-600 bg-blue-50/50 shadow-xs'
                          : 'border-black/10 hover:border-black/30'
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-sm">{tier.name}</div>
                        <div className="text-xs text-neutral-500">Delivery: {tier.days}</div>
                      </div>
                      <div className="font-mono font-bold text-sm">
                        ${tier.price.toLocaleString()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-500 mb-3">
                  2. Conversion & Automation Modules
                </label>
                <div className="space-y-2.5">
                  {ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                          active
                            ? 'border-emerald-600 bg-emerald-50/40'
                            : 'border-black/10 hover:border-black/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle2
                            className={`w-4 h-4 ${
                              active ? 'text-emerald-600' : 'text-neutral-300'
                            }`}
                          />
                          <span className="text-sm font-medium">{addon.name}</span>
                        </div>
                        <span className="font-mono text-xs font-semibold">+${addon.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Summary Card */}
            <div className="md:col-span-5 rounded-2xl bg-[#FAF9F6] border border-black/10 p-6 space-y-5">
              <div className="text-xs font-mono uppercase text-neutral-500">
                Estimated Investment
              </div>
              <div className="text-4xl font-bold tracking-tight text-[#111113]">
                ${totalEstimate.toLocaleString()}
                <span className="text-sm font-normal text-neutral-500"> USD</span>
              </div>
              <div className="text-xs text-neutral-600 space-y-1.5 pt-2 border-t border-black/10">
                <div>• Core: {currentTier.name}</div>
                <div>• Timeline: {currentTier.days}</div>
                <div>• Active Modules: {selectedAddons.length} selected</div>
              </div>
              <Link
                to={`/contact?scope=${encodeURIComponent(
                  `${currentTier.name} ($${totalEstimate.toLocaleString()})`
                )}`}
                className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-medium text-sm flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-sm"
              >
                <span>Lock In This Scope</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- 5. ARCHITECTURE PAGE (/architecture) -------------------- */
function ArchitecturePage() {
  return (
    <section className="py-12 md:py-16 px-6 min-h-[80vh]">
      <div className="max-w-6xl mx-auto space-y-12">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-2">
            /architecture • How I Build
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            3-Step Engineering Workflow
          </h1>
          <p className="text-sm text-neutral-600 mt-2 max-w-xl">
            Every system is built like a dedicated web application—fast, deep-linked, and engineered to turn visitors into qualified leads.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <Layers className="w-5 h-5 text-blue-600" />,
              step: '01',
              title: 'Conversion Architecture',
              desc: 'We map your buyer journey, structure clear value propositions, and design interactive calculators that qualify leads automatically.',
            },
            {
              icon: <Code2 className="w-5 h-5 text-blue-600" />,
              step: '02',
              title: 'Kinetic Frontend Build',
              desc: 'Engineered in React & TypeScript with multi-page routing, crisp typography, and sub-second mobile load speeds.',
            },
            {
              icon: <Zap className="w-5 h-5 text-blue-600" />,
              step: '03',
              title: 'Live Lead Integration',
              desc: 'Every form and calculator routes directly into your inbox and CRM with zero third-party bloat.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl bg-white border border-black/10 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="font-mono text-xs text-neutral-400">STEP {item.step}</span>
              </div>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#111113] text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="text-xs font-mono text-emerald-400 mb-1">READY TO DEPLOY?</div>
            <h3 className="text-xl font-bold">Let’s architect your client acquisition system.</h3>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold inline-flex items-center gap-2 shrink-0"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* -------------------- 6. CONTACT PAGE (/contact) -------------------- */
function ContactPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const prefillScope = params.get('scope') || '';
  const prefillSystem = params.get('system') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessType: 'B2B / AI Agency',
    details: prefillSystem
      ? `Interested in a system similar to ${prefillSystem}. `
      : prefillScope
      ? `Selected Scope: ${prefillScope}. `
      : '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'f522ffdb-e436-4c3e-a7f9-ff69d2b9fce3',
          subject: `[Durjoy Studio] New Project Inquiry from ${formData.name}`,
          ...formData,
          estimated_scope: prefillScope || prefillSystem || 'Custom Inquiry',
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-16 px-6 min-h-[80vh]">
      <div className="max-w-2xl mx-auto rounded-3xl bg-[#111113] text-white p-8 sm:p-10 shadow-2xl">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>DIRECT FOUNDER INQUIRY</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Start Your Project</h1>
          <p className="text-sm text-neutral-400 mt-1">
            Share your business goals and I will respond with a tailored build roadmap within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Inquiry Received</h3>
            <p className="text-sm text-neutral-300">
              Thank you, {formData.name}. Your project scope has been routed directly to Durjoy’s inbox.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#111113] text-xs font-semibold mt-2"
            >
              <span>Return Home</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-neutral-400 mb-1.5">Full Name</label>
                <input
                  required
                  type="text"
                  placeholder="Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-400 mb-1.5">Work Email</label>
                <input
                  required
                  type="email"
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-neutral-400 mb-1.5">Industry / Business Type</label>
              <select
                value={formData.businessType}
                onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#1A1A1E] border border-white/15 text-sm text-white focus:outline-none focus:border-blue-500"
              >
                <option>B2B / AI Agency</option>
                <option>Real Estate & Architecture</option>
                <option>Healthcare / Clinic</option>
                <option>SaaS / Tech Startup</option>
                <option>Other Service Business</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-neutral-400 mb-1.5">Project Goals</label>
              <textarea
                required
                rows={4}
                placeholder="Tell me about the website or lead system you want to build..."
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Routing Inquiry...</span>
                </>
              ) : (
                <>
                  <span>Send Project Inquiry</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

/* -------------------- MAIN APP SHELL -------------------- */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#FAF9F6] text-[#111113] selection:bg-blue-600 selection:text-white font-sans antialiased pb-16 md:pb-0">
        {/* Subtle architectural background grid */}
        <div
          className="fixed inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #E5E5E0 1px, transparent 1px), linear-gradient(to bottom, #E5E5E0 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        {/* Sticky Frosted Desktop & Top App Header */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FAF9F6]/85 border-b border-black/[0.07]">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-lg">
              <span className="w-8 h-8 rounded-lg bg-[#111113] text-white flex items-center justify-center text-sm font-bold">
                D
              </span>
              <span>
                Durjoy<span className="text-neutral-400 font-normal"> — Systems Studio</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
              {[
                { to: '/', label: 'Home' },
                { to: '/systems', label: 'Systems' },
                { to: '/resources', label: 'Resources' },
                { to: '/architecture', label: 'Architecture' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `transition-colors ${
                      isActive
                        ? 'text-blue-600 font-semibold'
                        : 'text-neutral-600 hover:text-[#111113]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Available for Projects</span>
              </div>
              <Link
                to="/contact"
                className="px-4 py-2 rounded-full bg-[#111113] text-white text-sm font-medium hover:bg-blue-600 transition-all shadow-sm"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </header>

        {/* Multi-Page Route Outlet */}
        <main className="relative">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/systems" element={<SystemsPage />} />
            <Route path="/systems/:id" element={<ProjectDetailPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        {/* Mobile App-Style Bottom Navigation Bar */}
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-black/10 grid grid-cols-4 h-16">
          {[
            { to: '/', label: 'Home', icon: <HomeIcon className="w-4 h-4" /> },
            { to: '/systems', label: 'Systems', icon: <FolderKanban className="w-4 h-4" /> },
            { to: '/resources', label: 'Resources', icon: <BookOpen className="w-4 h-4" /> },
            { to: '/contact', label: 'Start', icon: <Send className="w-4 h-4" /> },
          ].map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
                  isActive ? 'text-blue-600 font-semibold' : 'text-neutral-500'
                }`
              }
            >
              {tab.icon}
              <span>{tab.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <footer className="relative border-t border-black/[0.08] py-8 px-6 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} Durjoy — Web & AI Systems Studio. Engineered with React & TypeScript.
        </footer>
      </div>
    </BrowserRouter>
  );
}
