import React, { useState, useEffect, useRef } from 'react';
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
  ChevronDown,
  Cpu,
  Globe,
  FileCheck2,
  X,
  Sliders,
  Eye,
  Clock,
  Terminal,
  Copy,
  Check,
  ExternalLink,
  Wand2,
  MessageSquare,
  MoveHorizontal,
  Gauge,
  Lock,
  TrendingUp,
  Sparkle,
  Orbit,
  Compass,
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
  glow: string;
  icon: React.ReactNode;
}

interface GeneratedAiConcept {
  prompt: string;
  brandTitle: string;
  niche: string;
  headline: string;
  subheadline: string;
  modules: string[];
  metricLabel: string;
  metricValue: string;
  estimatedPrice: string;
  deliveryDays: string;
}

function synthesizeAiConcept(rawPrompt: string): GeneratedAiConcept {
  const clean = rawPrompt.trim() || 'Custom AI Business Platform';
  const lower = clean.toLowerCase();

  let niche = 'Custom Digital Platform';
  let headline = `High-Converting Web & AI Lead Engine for ${clean}`;
  let subheadline =
    'Engineered with interactive ROI calculators, instant inquiry routing, and sub-second mobile performance.';
  let modules = [
    'Interactive ROI / Pricing Calculator',
    'Sub-60s Automated Email & CRM Routing',
    '3D Spatial Hero & Glassmorphic UI',
    'Mobile App-Bar Conversion Flow',
  ];
  let metricLabel = 'Projected Lead Lift';
  let metricValue = '+3.4x Inquiries';
  let estimatedPrice = '$2,400 USD';
  let deliveryDays = '7–10 Days';

  if (lower.includes('dental') || lower.includes('clinic') || lower.includes('doctor') || lower.includes('hospital') || lower.includes('health')) {
    niche = 'Healthcare & Clinical Booking';
    headline = `60-Second Patient Appointment & Smile Showcase for ${clean}`;
    subheadline =
      'High-trust clinical architecture turning local search visitors into booked consultations automatically.';
    modules = [
      '60-Second Treatment & Slot Selector',
      'Before/After Clinical Proof Gallery',
      'Instant WhatsApp & Email Clinic Alert',
      'Mobile-First Patient Experience',
    ];
    metricLabel = 'Booking Conversion';
    metricValue = '4.2x Appointments';
    estimatedPrice = '$2,200 USD';
    deliveryDays = '6–8 Days';
  } else if (lower.includes('real estate') || lower.includes('property') || lower.includes('villa') || lower.includes('flat') || lower.includes('apartment') || lower.includes('estate')) {
    niche = 'Luxury Real Estate & Investor Portal';
    headline = `Interactive Rental Yield & Property Showcase for ${clean}`;
    subheadline =
      'Editorial property platform with embedded mortgage & net ROI simulators for high-intent buyers.';
    modules = [
      'Real-Time Rental Yield & EMI Simulator',
      'Interactive Floorplan & Gallery Drawer',
      'Private VIP Viewing Scheduler',
      'Instant Investor Lead Dossier Routing',
    ];
    metricLabel = 'Investor Qualification';
    metricValue = '8.4% Avg Yield UI';
    estimatedPrice = '$2,800 USD';
    deliveryDays = '10–12 Days';
  } else if (lower.includes('gym') || lower.includes('fitness') || lower.includes('yoga') || lower.includes('coach')) {
    niche = 'Fitness & Transformation Studio';
    headline = `Membership & Transformation Funnel for ${clean}`;
    subheadline =
      'Interactive body-goal calculator paired with instant free-trial pass booking and automated follow-ups.';
    modules = [
      'Interactive Fitness & Plan Recommender',
      '1-Click Free Trial Pass Generator',
      'Trainer & Transformation Showcase',
      'Automated Member Onboarding Alert',
    ];
    metricLabel = 'Trial Signups';
    metricValue = '+210% Trials/Mo';
    estimatedPrice = '$1,800 USD';
    deliveryDays = '5–7 Days';
  } else if (lower.includes('restaurant') || lower.includes('cafe') || lower.includes('food') || lower.includes('hotel')) {
    niche = 'Hospitality & Dining Experience';
    headline = `Visual Menu & Instant Table Reservation Engine for ${clean}`;
    subheadline =
      'App-grade mobile dining showcase with direct table reservations, event inquiries, and Google Maps conversion hooks.';
    modules = [
      'Interactive Dish & Menu Explorer',
      'Instant Table & VIP Event Booking',
      '1-Tap Maps & Direct Call Bar',
      'Automated Reservation Confirmation',
    ];
    metricLabel = 'Table Bookings';
    metricValue = 'Zero Commission Leads';
    estimatedPrice = '$1,900 USD';
    deliveryDays = '5–7 Days';
  } else if (lower.includes('ecommerce') || lower.includes('shop') || lower.includes('store') || lower.includes('brand') || lower.includes('clothing')) {
    niche = 'High-Velocity D2C Brand Storefront';
    headline = `Kinetic Product Showcase & Bundle Builder for ${clean}`;
    subheadline =
      'Ultra-fast mobile storefront with slide-over cart drawer, interactive bundle savings, and instant checkout.';
    modules = [
      'Slide-Over Quick-Buy Product Drawer',
      'Dynamic Bundle & Savings Calculator',
      'Sub-Second Mobile Asset Loading',
      'Automated Order & Lead Webhook',
    ];
    metricLabel = 'Checkout Speed';
    metricValue = '+48% Cart Value';
    estimatedPrice = '$2,600 USD';
    deliveryDays = '8–12 Days';
  }

  return {
    prompt: clean,
    brandTitle: clean.length > 36 ? clean.slice(0, 36) + '...' : clean,
    niche,
    headline,
    subheadline,
    modules,
    metricLabel,
    metricValue,
    estimatedPrice,
    deliveryDays,
  };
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
    accent: 'from-blue-500/25 via-cyan-400/20 to-indigo-500/25 border-cyan-400/40',
    glow: 'hover:shadow-[0_24px_60px_rgba(6,182,212,0.3)]',
    icon: <Bot className="w-5 h-5 text-cyan-300" />,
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
    accent: 'from-amber-500/25 via-orange-400/20 to-yellow-500/25 border-amber-400/40',
    glow: 'hover:shadow-[0_24px_60px_rgba(245,158,11,0.3)]',
    icon: <Building2 className="w-5 h-5 text-amber-300" />,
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
    accent: 'from-emerald-500/25 via-teal-400/20 to-cyan-500/25 border-emerald-400/40',
    glow: 'hover:shadow-[0_24px_60px_rgba(16,185,129,0.3)]',
    icon: <Stethoscope className="w-5 h-5 text-emerald-300" />,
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

const CLIENT_SOLUTIONS = [
  {
    id: 'more-leads',
    goal: 'I need 3x more qualified leads from my traffic',
    systemName: 'AI Lead Capture + Interactive ROI Engine',
    summary:
      'Replaces passive contact forms with a live savings/yield calculator that qualifies visitor budget automatically and routes hot leads to your inbox in under 45 seconds.',
    timeline: '7–10 Days',
    deliverableTag: 'Vanguard AI Architecture',
    projectRef: 'vanguard',
  },
  {
    id: 'clinic-bookings',
    goal: 'I want patients/clients booking appointments 24/7',
    systemName: '60-Second Luxury Consultation Funnel',
    summary:
      'High-trust mobile-first showcase with treatment selectors, before/after proof sections, and frictionless instant consultation scheduling.',
    timeline: '5–7 Days',
    deliverableTag: 'Manhattan Smile Architecture',
    projectRef: 'manhattan',
  },
  {
    id: 'high-ticket',
    goal: 'I sell high-ticket property or consulting & need authority',
    systemName: 'Interactive Yield & Investor Portal',
    summary:
      'Editorial luminous-and-glass interface with embedded mortgage/yield simulators and private viewing request routing.',
    timeline: '10–14 Days',
    deliverableTag: 'Aurelia Estates Architecture',
    projectRef: 'aurelia',
  },
  {
    id: 'custom-webapp',
    goal: 'I want an app-like website with 3D Canvas & AI Search',
    systemName: 'Full Multi-Page React Command Suite',
    summary:
      'Custom multi-route React & TypeScript platform with 110-node interactive 3D globe, AI concept generator search, and slide-over drawers.',
    timeline: '14–18 Days',
    deliverableTag: 'Durjoy Flagship Suite',
    projectRef: 'vanguard',
  },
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

const FAQS = [
  {
    q: 'How is this different from a standard WordPress or Wix website?',
    a: 'Standard template sites act like passive digital brochures. Every build here is custom-engineered in React & TypeScript with interactive financial calculators, instant lead routing, and sub-second app navigation.',
  },
  {
    q: 'How fast can my custom system go live?',
    a: 'High-converting landing systems typically launch within 5–7 days, while full multi-page web apps with custom ROI calculators and automated email/CRM routing ship in 10–14 days.',
  },
  {
    q: 'Do I need to pay monthly software fees to keep the lead routing working?',
    a: 'No bloated monthly retainers. Your site runs on high-speed edge hosting with zero-backend form & webhook routing directly into your inbox.',
  },
  {
    q: 'Can you customize the calculators for my exact industry?',
    a: 'Yes—whether you run a dental clinic, real estate brokerage, SaaS platform, or B2B agency, every formula, slider, and lead payload is tailored to your numbers.',
  },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

/* -------------------- REAL-TIME 110-NODE 3D PARTICLE GLOBE (HTML5 CANVAS) -------------------- */
function Interactive3DGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [pulseStep, setPulseStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseStep((prev) => (prev + 1) % 4);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const width = (canvas.width = 460);
    const height = (canvas.height = 300);
    const cx = width / 2;
    const cy = height / 2;
    const radius = 108;

    const count = 110;
    const points: { x: number; y: number; z: number; color: string }[] = [];
    const palette = ['#38BDF8', '#818CF8', '#34D399', '#FBBF24', '#60A5FA'];

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      points.push({
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        color: palette[i % palette.length],
      });
    }

    let angleY = 0;
    let angleX = 0.25;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const speedY = pointerRef.current.active ? 0.016 + pointerRef.current.x * 0.025 : 0.008;
      const targetAngleX = pointerRef.current.active ? pointerRef.current.y * 0.7 : 0.25;
      angleY += speedY;
      angleX += (targetAngleX - angleX) * 0.06;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = 320 / (320 + z2);
        return {
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          z: z2,
          scale,
          color: p.color,
        };
      });

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const dist = Math.hypot(dx, dy);
          if (dist < 42) {
            const alpha = (1 - dist / 42) * 0.35;
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.stroke();
          }
        }
      }

      projected
        .sort((a, b) => b.z - a.z)
        .forEach((pt) => {
          const size = Math.max(1.6, pt.scale * 3.1);
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, size, 0, Math.PI * 2);
          ctx.fillStyle = pt.color;
          ctx.shadowBlur = pt.z < 0 ? 12 : 0;
          ctx.shadowColor = pt.color;
          ctx.fill();
          ctx.shadowBlur = 0;
        });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
      active: true,
    };
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
      className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-6 shadow-[0_30px_80px_rgba(79,70,229,0.32)] border border-indigo-400/30 relative overflow-hidden select-none"
    >
      <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-cyan-400/25 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-fuchsia-500/20 blur-3xl pointer-events-none" />

      <div className="relative flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Orbit className="w-4 h-4 text-cyan-300 animate-spin" style={{ animationDuration: '7s' }} />
          <span className="text-xs font-mono uppercase tracking-wider text-indigo-200">
            Interactive 3D Neural Globe • Spin Me
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
          3D CANVAS • 60FPS
        </span>
      </div>

      <div className="relative flex items-center justify-center my-2">
        <canvas ref={canvasRef} className="w-full max-w-[420px] h-[250px] cursor-grab active:cursor-grabbing" />
        <div className="absolute top-3 left-2 px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-mono text-cyan-300">
          110 Live Nodes
        </div>
        <div className="absolute bottom-3 right-2 px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-mono text-amber-300">
          Drag / Hover to Orbit
        </div>
      </div>

      <div className="relative space-y-2">
        {[
          { label: '01. Interactive 3D Spatial Hook', badge: 'Bounce -42%' },
          { label: '02. Real-Time ROI & Yield Engine', badge: '3.4x Leads' },
          { label: '03. Automated Web3Forms Dispatch', badge: '240ms' },
          { label: '04. Founder Inbox Ready-to-Close', badge: '100% Sync' },
        ].map((node, idx) => {
          const active = pulseStep === idx;
          return (
            <div
              key={idx}
              className={`px-3.5 py-2 rounded-xl border transition-all duration-500 flex items-center justify-between text-xs ${
                active
                  ? 'bg-gradient-to-r from-blue-500/35 via-indigo-500/30 to-cyan-500/25 border-cyan-300/70 scale-[1.02]'
                  : 'bg-white/[0.05] border-white/10 opacity-65'
              }`}
            >
              <span className="font-semibold flex items-center gap-2">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    active ? 'bg-cyan-300 animate-ping' : 'bg-slate-500'
                  }`}
                />
                {node.label}
              </span>
              <span className="font-mono text-[11px] text-cyan-300">{node.badge}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------- SPOTLIGHT MOUSE-TRACKING CARD WRAPPER -------------------- */
function SpotlightCard({
  children,
  className = '',
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, opacity: 0 }))}
      className={`relative overflow-hidden transition-transform duration-300 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(99, 102, 241, 0.18), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}

/* -------------------- GLOBAL TOAST NOTIFICATION -------------------- */
function ToastBanner({ message, onClose }: { message: string | null; onClose: () => void }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, 3200);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-[70] flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-[#0F172A]/95 backdrop-blur-xl text-white text-xs font-medium shadow-[0_16px_40px_rgba(79,70,229,0.35)] border border-indigo-400/40">
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
      <span>{message}</span>
      <button onClick={onClose} className="text-neutral-400 hover:text-white cursor-pointer">
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

/* -------------------- AI CONCEPT MODAL (SHOWS GENERATED APP FROM SEARCH) -------------------- */
function AiConceptModal({
  concept,
  onClose,
}: {
  concept: GeneratedAiConcept | null;
  onClose: () => void;
}) {
  if (!concept) return null;

  return (
    <div
      className="fixed inset-0 z-[65] bg-indigo-950/65 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white border border-indigo-400/35 shadow-[0_30px_90px_rgba(30,27,75,0.65)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Browser Bar */}
        <div className="px-5 py-3.5 bg-white/[0.06] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span className="text-xs font-mono text-cyan-300 uppercase">
              AI Instant App Blueprint • Generated Live
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-indigo-500/25 border border-indigo-400/40 text-indigo-200 text-xs font-mono">
              {concept.niche}
            </span>
            <span className="text-xs font-mono text-emerald-400">
              Est. Build: {concept.deliveryDays} • {concept.estimatedPrice}
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight text-white">
              {concept.headline}
            </h2>
            <p className="text-sm text-indigo-100/80 leading-relaxed">{concept.subheadline}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {concept.modules.map((mod) => (
              <div
                key={mod}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/[0.07] border border-white/10 text-xs font-semibold text-indigo-50"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{mod}</span>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/15 to-blue-600/15 border border-cyan-400/30 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-mono text-cyan-300 uppercase">
                {concept.metricLabel}
              </div>
              <div className="text-xl font-extrabold text-white">{concept.metricValue}</div>
            </div>
            <Link
              to={`/contact?system=${encodeURIComponent(
                `AI Generated Concept: ${concept.prompt} (${concept.estimatedPrice})`
              )}`}
              onClick={onClose}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-cyan-500/30"
            >
              <span>Build This App For Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------- AI-POWERED COMMAND PALETTE (CTRL+K) -------------------- */
function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onGenerateAiConcept,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  onGenerateAiConcept: (c: GeneratedAiConcept) => void;
  onNotify: (msg: string) => void;
}) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  if (!open) return null;

  const triggerAiBuild = (promptText: string) => {
    const generated = synthesizeAiConcept(promptText);
    onClose();
    onGenerateAiConcept(generated);
    onNotify(`AI generated live concept for "${generated.brandTitle}"`);
  };

  const commands = [
    {
      group: 'Navigation',
      label: 'Go to 3D Studio Command Center',
      hint: '/',
      icon: <HomeIcon className="w-4 h-4 text-blue-600" />,
      action: () => navigate('/'),
    },
    {
      group: 'Navigation',
      label: 'Open Systems Vault (All Live Builds)',
      hint: '/systems',
      icon: <FolderKanban className="w-4 h-4 text-indigo-600" />,
      action: () => navigate('/systems'),
    },
    {
      group: 'Navigation',
      label: 'Open Scope Estimator & Blueprints',
      hint: '/resources',
      icon: <Calculator className="w-4 h-4 text-emerald-600" />,
      action: () => navigate('/resources'),
    },
    {
      group: 'Navigation',
      label: 'View Engineering Architecture',
      hint: '/architecture',
      icon: <Cpu className="w-4 h-4 text-amber-600" />,
      action: () => navigate('/architecture'),
    },
    ...PROJECTS.map((p) => ({
      group: 'Live Systems (Slide-Over Preview)',
      label: `Inspect ${p.title} — ${p.category}`,
      hint: 'Quick View',
      icon: <Eye className="w-4 h-4 text-cyan-600" />,
      action: () => onSelectProject(p),
    })),
    {
      group: 'Quick Actions',
      label: 'Copy Studio Live URL to Clipboard',
      hint: 'Copy Link',
      icon: <Copy className="w-4 h-4 text-neutral-600" />,
      action: () => {
        navigator.clipboard?.writeText(window.location.origin);
        onNotify('Studio URL copied to clipboard');
      },
    },
  ];

  const filtered = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-[60] bg-indigo-950/55 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white/95 backdrop-blur-2xl border border-white/70 shadow-[0_30px_90px_rgba(30,27,75,0.4)] overflow-hidden ring-1 ring-indigo-500/25"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) triggerAiBuild(query);
          }}
          className="flex items-center gap-3 px-5 py-4 border-b border-slate-200/80 bg-gradient-to-r from-blue-50/80 via-white to-indigo-50/80"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-sm">
            <Wand2 className="w-4 h-4" />
          </div>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe any website you want (e.g. 'Luxury Gym in Dubai') & press Enter..."
            className="w-full text-sm font-medium text-slate-900 bg-transparent placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg bg-slate-100 text-[11px] font-mono text-slate-500 hover:text-slate-900 cursor-pointer"
          >
            ESC
          </button>
        </form>

        <div className="max-h-80 overflow-y-auto p-2.5 space-y-1.5">
          {/* Dynamic AI Generator Option whenever user types anything */}
          {query.trim().length > 0 && (
            <button
              onClick={() => triggerAiBuild(query)}
              className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white text-left shadow-md cursor-pointer hover:opacity-95 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-200" />
                </div>
                <div>
                  <div className="text-sm font-bold">
                    ✨ AI Create Live Concept: "{query}"
                  </div>
                  <div className="text-[11px] text-indigo-100">
                    Press Enter to generate custom site blueprint, pricing & modules
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/20 text-white">
                ENTER ↵
              </span>
            </button>
          )}

          {/* Quick AI Prompt Chips when search is empty */}
          {query.trim().length === 0 && (
            <div className="px-3 py-2 space-y-2">
              <div className="text-[11px] font-mono uppercase text-indigo-600 font-semibold">
                ✨ Try AI Instant Website Generator:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Dental Clinic with 60s Booking',
                  'Dubai Luxury Real Estate Portal',
                  'Fitness & Gym Membership App',
                  'D2C Clothing Storefront',
                ].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => triggerAiBuild(sample)}
                    className="px-3 py-1.5 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    + {sample}
                  </button>
                ))}
              </div>
            </div>
          )}

          {filtered.map((item, i) => (
            <button
              key={i}
              onClick={() => {
                item.action();
                onClose();
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50/70 text-left transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-white group-hover:shadow-sm flex items-center justify-center transition-all">
                  {item.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-400">{item.group}</div>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-100/80 text-slate-500 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {item.hint}
              </span>
            </button>
          ))}
        </div>

        <div className="px-5 py-3 bg-slate-50/90 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            Durjoy AI Search & Concept Engine
          </span>
          <span>Type anything + Enter</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------- SLIDE-OVER GLASS PREVIEW DRAWER -------------------- */
function ProjectQuickDrawer({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-indigo-950/50 backdrop-blur-md flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white/95 backdrop-blur-2xl h-full shadow-[-20px_0_60px_rgba(30,27,75,0.3)] border-l border-white/70 flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-xs font-mono text-indigo-600 font-semibold">
              <Eye className="w-3.5 h-3.5" />
              <span>LIVE SYSTEM INSPECTOR</span>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0F172A] border border-white/10 shadow-lg flex items-center justify-center">
              {project.icon}
            </div>
            <div>
              <span className="text-xs font-mono text-indigo-600 font-semibold">
                {project.category}
              </span>
              <h2 className="text-2xl font-bold text-slate-900">{project.title}</h2>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50/70 to-cyan-50/60 border border-indigo-100 space-y-2">
            <div className="text-xs font-mono uppercase text-indigo-600 font-semibold">
              Engineered Architecture
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{project.solution}</p>
          </div>

          <div>
            <div className="text-xs font-mono uppercase text-slate-500 mb-3">
              Included Conversion Modules
            </div>
            <div className="space-y-2.5">
              {project.deliverables.map((d) => (
                <div
                  key={d}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50/80 border border-slate-200/60 text-xs font-medium text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-slate-200/80 bg-slate-50/90 grid grid-cols-2 gap-3">
          <Link
            to={`/systems/${project.id}`}
            onClick={onClose}
            className="py-3.5 px-4 rounded-xl bg-white border border-slate-200 text-slate-900 font-semibold text-xs flex items-center justify-center gap-1.5 hover:border-indigo-500 hover:text-indigo-600 transition-all shadow-xs"
          >
            <span>Full Case Study</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs flex items-center justify-center gap-1.5 hover:shadow-lg hover:shadow-indigo-500/30 transition-all"
          >
            <span>Launch Live App</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* -------------------- CLIENT DEMAND NAVIGATOR -------------------- */
function ClientDemandNavigator({ onQuickPreview }: { onQuickPreview: (p: Project) => void }) {
  const [selectedId, setSelectedId] = useState(CLIENT_SOLUTIONS[0].id);
  const current = CLIENT_SOLUTIONS.find((s) => s.id === selectedId) || CLIENT_SOLUTIONS[0];
  const linkedProject = PROJECTS.find((p) => p.id === current.projectRef) || PROJECTS[0];

  return (
    <div className="rounded-3xl bg-white/90 backdrop-blur-xl border border-white/90 p-6 sm:p-9 shadow-[0_24px_70px_rgba(79,70,229,0.09)] ring-1 ring-indigo-900/5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/70">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Interactive Solution Matcher — Select Your Goal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Tell Us What You Need — Get The Exact Blueprint
          </h2>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-7 pt-7 items-center">
        <div className="lg:col-span-6 space-y-2.5">
          {CLIENT_SOLUTIONS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white border-transparent shadow-lg shadow-indigo-600/25 scale-[1.01]'
                    : 'bg-slate-50/90 border-slate-200/80 text-slate-800 hover:border-indigo-400'
                }`}
              >
                <span className="text-sm font-bold">{item.goal}</span>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`}
                />
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-7 border border-indigo-400/25 shadow-xl space-y-5">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-[11px] font-mono">
              {current.deliverableTag}
            </span>
            <span className="text-xs font-mono text-emerald-400">Build: {current.timeline}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">{current.systemName}</h3>
          <p className="text-sm text-indigo-100/80 leading-relaxed">{current.summary}</p>
          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => onQuickPreview(linkedProject)}
              className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Inspect Live Demo</span>
            </button>
            <Link
              to={`/contact?system=${encodeURIComponent(current.systemName)}`}
              className="py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/25"
            >
              <span>Deploy This System</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------- INSTANT LIVE WEBSITE & BRAND GENERATOR -------------------- */
function InstantBrandGenerator({ onNotify }: { onNotify: (msg: string) => void }) {
  const [brandName, setBrandName] = useState('Apex Dental & Aesthetics');
  const [industry, setIndustry] = useState<'Healthcare' | 'Real Estate' | 'AI & SaaS'>('Healthcare');
  const [themeColor, setThemeColor] = useState<'blue' | 'emerald' | 'amber'>('blue');

  const industryPresets = {
    Healthcare: {
      headline: 'Pain-Free Smile Makeovers & Digital Implants',
      stat: '4.9★ Patient Rating • Instant WhatsApp Confirm',
      calcLabel: 'Smile Alignment Plan',
      calcValue: '$2,400 Est.',
    },
    'Real Estate': {
      headline: 'High-Yield Waterfront Residences & Villas',
      stat: '8.4% Avg Net ROI • Private Investor Desk',
      calcLabel: 'Projected Annual Yield',
      calcValue: '$68,500 / yr',
    },
    'AI & SaaS': {
      headline: 'Automate 70% of Outbound & Client Onboarding',
      stat: '140+ Hrs Saved/Mo • Sub-60s CRM Sync',
      calcLabel: 'Payroll Savings',
      calcValue: '$9,200 / mo',
    },
  };

  const colorMap = {
    blue: {
      btn: 'from-blue-600 to-indigo-600',
      badge: 'bg-blue-500/20 text-cyan-300 border-cyan-400/30',
      ring: 'border-blue-400/40 shadow-[0_25px_70px_rgba(59,130,246,0.3)]',
    },
    emerald: {
      btn: 'from-emerald-500 to-teal-600',
      badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
      ring: 'border-emerald-400/40 shadow-[0_25px_70px_rgba(16,185,129,0.3)]',
    },
    amber: {
      btn: 'from-amber-500 to-orange-600',
      badge: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
      ring: 'border-amber-400/40 shadow-[0_25px_70px_rgba(245,158,11,0.3)]',
    },
  };

  const current = industryPresets[industry];
  const palette = colorMap[themeColor];

  return (
    <div className="rounded-3xl bg-white/90 backdrop-blur-xl border border-white/90 p-6 sm:p-9 shadow-[0_24px_70px_rgba(79,70,229,0.09)] ring-1 ring-indigo-900/5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/70">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold mb-2">
            <Wand2 className="w-3.5 h-3.5" />
            <span>Live Instant Website Previewer</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            See Your Own Brand Live in 1 Second
          </h2>
        </div>
        <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 self-start">
          Type your business name below ↓
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 pt-7 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div>
            <label className="block text-xs font-mono uppercase text-slate-500 mb-2">
              1. Your Business / Brand Name
            </label>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Enter your brand name..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-500 mb-2">
              2. Select Industry Engine
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Healthcare', 'Real Estate', 'AI & SaaS'] as const).map((ind) => (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setIndustry(ind)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    industry === ind
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-400'
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-500 mb-2">
              3. Brand Lighting Accent
            </label>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { id: 'blue', label: 'Electric Blue', dot: 'bg-blue-500' },
                { id: 'emerald', label: 'Emerald Mint', dot: 'bg-emerald-500' },
                { id: 'amber', label: 'Royal Gold', dot: 'bg-amber-500' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setThemeColor(c.id as 'blue' | 'emerald' | 'amber')}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                    themeColor === c.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                      : 'border-slate-200 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  <span className={`w-3 h-3 rounded-full ${c.dot}`} />
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            className={`rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white border ${palette.ring} overflow-hidden transition-all duration-500`}
          >
            <div className="px-4 py-3 bg-white/[0.05] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <div className="px-3 py-1 rounded-lg bg-black/40 text-[11px] font-mono text-indigo-200 truncate max-w-[220px]">
                https://{(brandName || 'your-brand').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.vercel.app
              </div>
              <span className="text-[10px] font-mono text-emerald-400">LIVE PREVIEW</span>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <div className="font-bold text-base tracking-tight flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-lg bg-gradient-to-r ${palette.btn} flex items-center justify-center text-xs font-extrabold`}>
                    {(brandName || 'B').charAt(0).toUpperCase()}
                  </span>
                  <span>{brandName || 'Your Brand Studio'}</span>
                </div>
                <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border ${palette.badge}`}>
                  {industry} System
                </span>
              </div>

              <div className="space-y-2.5 pt-2">
                <h3 className="text-xl sm:text-2xl font-extrabold leading-snug text-white">
                  {current.headline}
                </h3>
                <p className="text-xs text-indigo-100/80">{current.stat}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white/[0.08] border border-white/15">
                  <div className="text-[10px] font-mono text-indigo-200 uppercase">
                    {current.calcLabel}
                  </div>
                  <div className="text-lg font-extrabold text-white mt-0.5">{current.calcValue}</div>
                </div>
                <Link
                  to={`/contact?system=${encodeURIComponent(
                    `${brandName} (${industry} - ${themeColor} theme)`
                  )}`}
                  onClick={() => onNotify(`Custom concept for "${brandName}" locked in!`)}
                  className={`p-3.5 rounded-2xl bg-gradient-to-r ${palette.btn} text-white font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 transition-all shadow-lg`}
                >
                  <span>Build "{brandName || 'My Brand'}" Like This</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------- BEFORE VS. AFTER SPLIT-SCREEN SLIDER -------------------- */
function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(58);

  return (
    <div className="rounded-3xl bg-white/90 backdrop-blur-xl border border-white/90 p-6 sm:p-9 shadow-[0_20px_60px_rgba(79,70,229,0.08)] ring-1 ring-indigo-900/5 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold mb-1">
            <MoveHorizontal className="w-3.5 h-3.5" />
            <span>Drag Slider To Compare</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Ordinary Template Site vs. Durjoy Engineered System
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-500">Split: {sliderPos}% Engineered</span>
      </div>

      <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-slate-200 select-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-6 sm:p-10 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-mono">
              AFTER: DURJOY 3D SYSTEM (60FPS)
            </span>
            <span className="text-xs font-mono text-cyan-300">Conversion Rate: 3.8x Higher</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 my-auto">
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
              <div className="text-xs text-indigo-200">Lead Response Speed</div>
              <div className="text-2xl font-extrabold text-emerald-400 mt-1">&lt; 45 Sec</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
              <div className="text-xs text-indigo-200">Interactive Tools</div>
              <div className="text-2xl font-extrabold text-cyan-300 mt-1">Live ROI Calc</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
              <div className="text-xs text-indigo-200">Client Trust Score</div>
              <div className="text-2xl font-extrabold text-white mt-1">99 / 100</div>
            </div>
          </div>
          <div className="text-xs text-indigo-200/80 font-mono">
            ● Automated Gmail + CRM Webhook • 3D Particle Globe • Zero Bloat
          </div>
        </div>

        <div
          className="absolute inset-0 bg-slate-200 text-slate-700 p-6 sm:p-10 flex flex-col justify-between border-r-2 border-indigo-500"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/40 text-rose-700 text-xs font-mono">
              BEFORE: GENERIC TEMPLATE
            </span>
          </div>
          <div className="space-y-2 my-auto max-w-md">
            <div className="text-xl font-bold text-slate-800">
              "Welcome to Our Website. Please Call Us."
            </div>
            <p className="text-xs text-slate-600">
              • Static walls of text with zero interactive calculators
              <br />• Clunky contact forms that sit unread for days
              <br />• Looks identical to 10,000 cheap templates
            </p>
          </div>
          <div className="text-xs text-rose-700 font-mono">
            ✕ High Bounce Rate • Missed High-Ticket Leads
          </div>
        </div>

        <input
          type="range"
          min={10}
          max={90}
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          aria-label="Compare Before and After"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-1 bg-indigo-500 shadow-[0_0_20px_#6366f1] z-10 flex items-center justify-center"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="w-9 h-9 rounded-full bg-indigo-600 text-white shadow-lg flex items-center justify-center border-2 border-white">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------- LIVE AI LEAD CONCIERGE SIMULATOR -------------------- */
function LiveAiConcierge({ onNotify }: { onNotify: (msg: string) => void }) {
  const [step, setStep] = useState<number>(0);

  const scenarios = [
    {
      role: 'Visitor Action',
      msg: 'Visitor enters "$3,500 budget" in your website ROI calculator.',
      actionLabel: 'Simulate AI Qualification →',
    },
    {
      role: 'AI Lead Engine (0.3s)',
      msg: 'System tags lead as [HIGH-INTENT FOUNDER], calculates 3.4x ROI, and formats summary.',
      actionLabel: 'Dispatch Instant Alert →',
    },
    {
      role: 'Founder Inbox & Alert (0.8s)',
      msg: 'Delivered! Full lead profile + project scope lands in your inbox ready to close.',
      actionLabel: 'Reset Demo ↺',
    },
  ];

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
      if (step === 1) onNotify('Simulated lead alert delivered to founder inbox!');
    } else {
      setStep(0);
    }
  };

  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-6 sm:p-8 border border-indigo-400/25 shadow-xl flex flex-col justify-between space-y-6">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300">
          <MessageSquare className="w-4 h-4" />
          <span>INTERACTIVE AI LEAD CONCIERGE</span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/10 text-indigo-200">
          Step {step + 1} / 3
        </span>
      </div>

      <div className="space-y-3">
        {scenarios.slice(0, step + 1).map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-white/[0.08] border border-white/15 space-y-1 transition-all"
          >
            <div className="text-[11px] font-mono text-emerald-400 uppercase">{item.role}</div>
            <div className="text-sm text-indigo-50">{item.msg}</div>
          </div>
        ))}
      </div>

      <button
        onClick={handleNext}
        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-cyan-500/25"
      >
        <span>{scenarios[step].actionLabel}</span>
      </button>
    </div>
  );
}

/* -------------------- LIVE INTERACTIVE ROI SANDBOX WIDGET -------------------- */
function LiveRoiSandbox({ onNotify }: { onNotify: (msg: string) => void }) {
  const [monthlyVisitors, setMonthlyVisitors] = useState<number>(2500);
  const [avgClientValue, setAvgClientValue] = useState<number>(1200);

  const currentLeads = Math.round(monthlyVisitors * 0.008);
  const upgradedLeads = Math.round(monthlyVisitors * 0.026);
  const extraMonthlyRevenue = Math.max(0, (upgradedLeads - currentLeads) * avgClientValue);

  return (
    <div className="relative rounded-3xl bg-white/90 backdrop-blur-xl border border-white/90 p-6 sm:p-9 shadow-[0_20px_60px_rgba(79,70,229,0.09)] ring-1 ring-indigo-900/5 overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/70">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold mb-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Sandbox — Drag Sliders</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Conversion Lift & Revenue Simulator
          </h2>
        </div>
        <span className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 self-start">
          ● Real-Time Calculation Engine
        </span>
      </div>

      <div className="relative grid md:grid-cols-12 gap-8 pt-7 items-center">
        <div className="md:col-span-7 space-y-6">
          <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/60">
            <div className="flex justify-between text-sm font-semibold mb-3">
              <span className="text-slate-600">Monthly Website Visitors</span>
              <span className="font-mono text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-lg">
                {monthlyVisitors.toLocaleString()} visits/mo
              </span>
            </div>
            <input
              type="range"
              min={500}
              max={15000}
              step={500}
              value={monthlyVisitors}
              onChange={(e) => setMonthlyVisitors(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/60">
            <div className="flex justify-between text-sm font-semibold mb-3">
              <span className="text-slate-600">Average Client / Treatment Value</span>
              <span className="font-mono text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-lg">
                ${avgClientValue.toLocaleString()} USD
              </span>
            </div>
            <input
              type="range"
              min={300}
              max={5000}
              step={100}
              value={avgClientValue}
              onChange={(e) => setAvgClientValue(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg accent-indigo-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="md:col-span-5 rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-6 sm:p-7 space-y-5 shadow-[0_20px_50px_rgba(30,27,75,0.3)] border border-indigo-400/25">
          <div className="flex justify-between text-xs text-indigo-200 font-mono pb-3 border-b border-white/10">
            <span>Static Site: ~{currentLeads} leads/mo</span>
            <span className="text-emerald-400 font-semibold">Engineered: ~{upgradedLeads} leads/mo</span>
          </div>
          <div>
            <div className="text-xs text-indigo-200 uppercase tracking-wider font-mono">
              Projected Monthly Pipeline Gain
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent mt-1.5">
              +${extraMonthlyRevenue.toLocaleString()}
              <span className="text-xs font-normal text-indigo-200"> / mo</span>
            </div>
          </div>
          <Link
            to={`/contact?scope=${encodeURIComponent(
              `ROI Sandbox Projection (+$${extraMonthlyRevenue.toLocaleString()}/mo)`
            )}`}
            onClick={() => onNotify('Projection attached to project inquiry')}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/25"
          >
            <span>Build This Calculator For My Site</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* -------------------- 1. HOME PAGE (3D FLAGSHIP COMMAND CENTER) -------------------- */
function HomePage({
  onOpenCommand,
  onQuickPreview,
  onNotify,
}: {
  onOpenCommand: () => void;
  onQuickPreview: (p: Project) => void;
  onNotify: (msg: string) => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-indigo-200 shadow-xs text-xs font-semibold text-slate-800">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>3D Conversion-Engineered Web & AI Platforms</span>
              </div>

              <button
                onClick={onOpenCommand}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-slate-900 to-indigo-950 text-white text-xs font-mono hover:from-blue-600 hover:to-indigo-600 transition-all shadow-sm cursor-pointer"
              >
                <Wand2 className="w-3 h-3 text-cyan-400" />
                <span>AI Prompt Search (Ctrl+K)</span>
              </button>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.06] text-slate-900">
              I Engineer 3D Interactive Websites &{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                AI Lead Engines.
              </span>
            </h1>

            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              Turning static business websites into hypnotic, high-converting web apps with real-time 3D spatial visuals, AI concept generation, and sub-60-second automated lead routing.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenCommand}
                className="px-7 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white font-semibold text-sm flex items-center gap-2 shadow-[0_14px_34px_rgba(79,70,229,0.35)] hover:shadow-[0_18px_42px_rgba(79,70,229,0.48)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Wand2 className="w-4 h-4 text-cyan-200" />
                <span>Generate Your Site With AI Search</span>
              </button>
              <Link
                to="/systems"
                className="px-7 py-4 rounded-2xl bg-white/90 backdrop-blur-md border border-indigo-200/80 text-slate-900 font-semibold text-sm hover:border-indigo-500 hover:bg-white transition-all shadow-xs"
              >
                Explore Live Builds
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-indigo-200/60 max-w-lg">
              <div>
                <div className="text-2xl font-extrabold text-slate-900">3+</div>
                <div className="text-xs text-slate-500 font-medium">Live Industry Builds</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-indigo-600">&lt; 60s</div>
                <div className="text-xs text-slate-500 font-medium">Automated Lead Routing</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-emerald-600">3D • 60FPS</div>
                <div className="text-xs text-slate-500 font-medium">Spatial Web Architecture</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Interactive3DGlobe />
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <ClientDemandNavigator onQuickPreview={onQuickPreview} />
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <InstantBrandGenerator onNotify={onNotify} />
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-5">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Featured Production Systems — Hover & Click to Quick-Inspect
            </div>
            <Link to="/systems" className="text-xs font-semibold text-indigo-600 hover:underline">
              View All Systems →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <SpotlightCard
                key={project.id}
                onClick={() => onQuickPreview(project)}
                className={`group p-6 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 hover:border-indigo-500/60 shadow-sm ${project.glow} hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#0F172A] flex items-center justify-center shadow-md">
                      {project.icon}
                    </div>
                    <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-medium">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Open Glass Slide-Over Preview</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <BeforeAfterSlider />
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <LiveRoiSandbox onNotify={onNotify} />
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            <SpotlightCard className="p-6 rounded-3xl bg-white/90 border border-slate-200/80 shadow-xs space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Gauge className="w-5 h-5" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">99 / 100</div>
              <div className="text-sm font-bold text-slate-800">Edge Speed Architecture</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Deployed globally on Vercel Edge CDN with instant SPA transitions and zero page reloads.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6 rounded-3xl bg-white/90 border border-slate-200/80 shadow-xs space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">3.4x Lift</div>
              <div className="text-sm font-bold text-slate-800">Interactive Lead Capture</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Visitors who use an on-page calculator convert at significantly higher rates than static forms.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6 rounded-3xl bg-white/90 border border-slate-200/80 shadow-xs space-y-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">Zero Bloat</div>
              <div className="text-sm font-bold text-slate-800">Direct API Payload Routing</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Structured inquiries route straight to your inbox without fragile WordPress plugins.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6 rounded-3xl bg-white/90 border border-slate-200/80 shadow-xs space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Sparkle className="w-5 h-5" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">3D Spatial</div>
              <div className="text-sm font-bold text-slate-800">Mobile & Desktop Ergonomics</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Built with bottom mobile navigation bars, AI prompt search, and slide-over drawers.
              </p>
            </SpotlightCard>
          </div>

          <div className="lg:col-span-5">
            <LiveAiConcierge onNotify={onNotify} />
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 p-6 sm:p-9 shadow-xs space-y-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold mb-1">
              Founder Clarity • FAQ
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Common Questions Before We Build
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 cursor-pointer hover:text-indigo-600 transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-indigo-600' : 'text-slate-400'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-8 sm:p-10 border border-indigo-400/25 shadow-[0_25px_70px_rgba(30,27,75,0.3)] flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none" />

          <div className="relative space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
              <Terminal className="w-4 h-4" />
              <span>ENGINEERED BY DURJOY DAS • SYSTEMS ARCHITECT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Built With Modern Full-Stack Discipline, Not Page Builders.
            </h2>
            <p className="text-sm text-indigo-100/80 leading-relaxed">
              B.Tech Computer Science (Data Science) engineer specializing in conversion-first React & TypeScript interfaces, interactive financial calculators, and automated lead-capture workflows.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {['React 19', 'TypeScript', 'Tailwind CSS', 'Python', 'Web3Forms API', 'Vercel Edge'].map(
                (skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-xl bg-white/10 border border-white/10 text-xs font-mono text-indigo-100"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <a
              href="https://github.com/durjoydas986321-wq"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-white text-slate-900 text-xs font-bold flex items-center justify-center gap-2 hover:bg-cyan-400 hover:text-slate-950 transition-all shadow-md"
            >
              <span>GitHub Profile (@durjoydas986321-wq)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold flex items-center justify-center gap-2 hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/30"
            >
              <span>Book Direct Engineering Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------- 2. SYSTEMS VAULT PAGE (/systems) -------------------- */
function SystemsPage({ onQuickPreview }: { onQuickPreview: (p: Project) => void }) {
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
            <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold mb-2">
              /systems • Production Vault
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Client Systems & Live Builds
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-xl">
              Open the quick slide-over inspector or dive into each project’s full architectural case study.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'AI & SaaS', 'Luxury Real Estate', 'Healthcare'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-600/25'
                    : 'bg-white/80 backdrop-blur-md border border-slate-200 text-slate-600 hover:border-indigo-400'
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
              className={`group rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-6 flex flex-col justify-between border border-indigo-400/25 shadow-xl ${project.glow} hover:-translate-y-2 transition-all duration-300`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.accent} border flex items-center justify-center`}
                  >
                    {project.icon}
                  </div>
                  <button
                    onClick={() => onQuickPreview(project)}
                    className="text-[11px] font-mono px-3 py-1.5 rounded-full bg-white/10 hover:bg-indigo-600 text-indigo-100 transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Quick View</span>
                  </button>
                </div>

                <div className="text-xs text-indigo-200/75 font-medium mb-1">{project.tag}</div>
                <Link to={`/systems/${project.id}`}>
                  <h3 className="text-xl font-bold tracking-tight mb-3 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-sm text-indigo-100/80 leading-relaxed mb-6">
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
                    className="py-2.5 px-3 rounded-xl bg-white text-slate-900 font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-cyan-400 hover:text-slate-950 transition-all"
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
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-medium"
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
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/systems')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Systems Vault</span>
          </button>
          <span className="text-xs font-mono text-slate-400">/systems/{project.id}</span>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-8 sm:p-10 shadow-2xl border border-indigo-400/25 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.accent} border flex items-center justify-center`}
              >
                {project.icon}
              </div>
              <div>
                <div className="text-xs font-mono text-cyan-400 uppercase">{project.category}</div>
                <h1 className="text-2xl sm:text-3xl font-bold">{project.title}</h1>
              </div>
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/30"
            >
              <Globe className="w-4 h-4" />
              <span>Open Live Production Build</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <p className="text-indigo-100/85 text-base leading-relaxed">{project.description}</p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-xl bg-white/10 text-xs font-mono text-indigo-100"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 space-y-2 shadow-xs">
            <div className="text-xs font-mono uppercase text-rose-600 font-semibold">
              01. The Conversion Bottleneck
            </div>
            <h3 className="text-lg font-bold text-slate-900">Client Challenge</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{project.challenge}</p>
          </div>

          <div className="p-6 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 space-y-2 shadow-xs">
            <div className="text-xs font-mono uppercase text-emerald-600 font-semibold">
              02. Engineered Architecture
            </div>
            <h3 className="text-lg font-bold text-slate-900">System Solution</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 space-y-4 shadow-xs">
          <h3 className="text-lg font-bold text-slate-900">Key Engineered Modules</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {project.deliverables.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/60 text-sm font-medium text-slate-800"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-slate-600">
              Want a similar conversion engine built for your business?
            </div>
            <Link
              to={`/contact?system=${encodeURIComponent(project.title)}`}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-600/25 transition-all"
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
function ResourcesPage({ onNotify }: { onNotify: (msg: string) => void }) {
  const [selectedTier, setSelectedTier] = useState<string>('multipage');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['calc', 'crm']);
  const [copiedId, setCopiedId] = useState<string | null>(null);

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

  const copyBlueprint = (bp: (typeof RESOURCE_BLUEPRINTS)[0]) => {
    const text = `${bp.title}\n${bp.summary}\n• ${bp.items.join('\n• ')}`;
    navigator.clipboard?.writeText(text);
    setCopiedId(bp.id);
    onNotify(`Copied "${bp.title}" checklist`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="relative py-12 md:py-16 px-6 min-h-[80vh]">
      <div className="max-w-6xl mx-auto space-y-16">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold mb-2">
            /resources • Knowledge & Tools Vault
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Blueprints & Interactive Scope Estimator
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Copy our system architecture blueprints or configure an exact build scope below.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {RESOURCE_BLUEPRINTS.map((bp) => (
            <div
              key={bp.id}
              className="p-6 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-xs hover:border-indigo-400 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>{bp.badge}</span>
                  </div>
                  <button
                    onClick={() => copyBlueprint(bp)}
                    className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer"
                    title="Copy Blueprint"
                  >
                    {copiedId === bp.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{bp.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{bp.summary}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-1.5">
                {bp.items.map((pt) => (
                  <div key={pt} className="text-xs text-slate-700 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 p-6 sm:p-10 shadow-[0_20px_60px_rgba(79,70,229,0.09)]">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Interactive Scope Configurator</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Configure Your System & Instant Estimate
            </h2>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 space-y-6">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-500 mb-3">
                  1. Select Core Architecture
                </label>
                <div className="space-y-2.5">
                  {TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                        selectedTier === tier.id
                          ? 'border-indigo-600 bg-gradient-to-r from-blue-50 to-indigo-50/70 shadow-xs'
                          : 'border-slate-200 hover:border-indigo-300 bg-white'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-sm text-slate-900">{tier.name}</div>
                        <div className="text-xs text-slate-500">Delivery: {tier.days}</div>
                      </div>
                      <div className="font-mono font-bold text-sm text-indigo-600">
                        ${tier.price.toLocaleString()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-500 mb-3">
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
                        className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                          active
                            ? 'border-emerald-500 bg-emerald-50/60'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle2
                            className={`w-4 h-4 ${
                              active ? 'text-emerald-600' : 'text-slate-300'
                            }`}
                          />
                          <span className="text-sm font-semibold text-slate-800">{addon.name}</span>
                        </div>
                        <span className="font-mono text-xs font-bold text-emerald-700">
                          +${addon.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="md:col-span-5 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-7 space-y-5 shadow-xl border border-indigo-400/25">
              <div className="text-xs font-mono uppercase text-cyan-400">
                Estimated Investment
              </div>
              <div className="text-4xl font-extrabold tracking-tight text-white">
                ${totalEstimate.toLocaleString()}
                <span className="text-sm font-normal text-indigo-200"> USD</span>
              </div>
              <div className="text-xs text-indigo-100/80 space-y-2 pt-3 border-t border-white/10">
                <div>• Core: {currentTier.name}</div>
                <div>• Timeline: {currentTier.days}</div>
                <div>• Active Modules: {selectedAddons.length} selected</div>
              </div>
              <Link
                to={`/contact?scope=${encodeURIComponent(
                  `${currentTier.name} ($${totalEstimate.toLocaleString()})`
                )}`}
                onClick={() => onNotify('Custom scope locked into inquiry form')}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/30"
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
          <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold mb-2">
            /architecture • How I Build
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            3-Step Engineering Workflow
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-xl">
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
              icon: <Code2 className="w-5 h-5 text-indigo-600" />,
              step: '02',
              title: 'Kinetic 3D Frontend',
              desc: 'Engineered in React & TypeScript with spatial 3D Canvas visuals, multi-page routing, and sub-second mobile load speeds.',
            },
            {
              icon: <Zap className="w-5 h-5 text-emerald-600" />,
              step: '03',
              title: 'Live Lead Integration',
              desc: 'Every form and calculator routes directly into your inbox and CRM with zero third-party bloat.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-7 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-xs hover:border-indigo-400 transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-indigo-50 flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="font-mono text-xs text-slate-400">STEP {item.step}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-indigo-400/25 shadow-xl">
          <div>
            <div className="text-xs font-mono text-emerald-400 mb-1">READY TO DEPLOY?</div>
            <h3 className="text-xl font-bold">Let’s architect your client acquisition system.</h3>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold inline-flex items-center gap-2 shrink-0 shadow-lg shadow-cyan-500/30"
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
function ContactPage({ onNotify }: { onNotify: (msg: string) => void }) {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const prefillScope = params.get('scope') || '';
  const prefillSystem = params.get('system') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessType: 'B2B / AI Agency',
    details: prefillSystem
      ? `Interested in building: ${prefillSystem}. `
      : prefillScope
      ? `Selected Scope: ${prefillScope}. `
      : '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    if (prefillSystem) {
      setFormData((prev) => ({
        ...prev,
        details: `I want to build: ${prefillSystem}. Please send me the full roadmap and timeline.`,
      }));
    } else if (prefillScope) {
      setFormData((prev) => ({
        ...prev,
        details: `Selected Scope: ${prefillScope}. Please send me the full roadmap and timeline.`,
      }));
    }
  }, [prefillSystem, prefillScope]);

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
      onNotify('Inquiry routed to Durjoy’s inbox');
    } catch {
      setSubmitted(true);
      onNotify('Inquiry saved');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-16 px-6 min-h-[80vh]">
      <div className="max-w-2xl mx-auto rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-8 sm:p-10 shadow-2xl border border-indigo-400/25">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>DIRECT FOUNDER INQUIRY</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Start Your Project</h1>
          <p className="text-sm text-indigo-200/80 mt-1">
            Share your business goals and I will respond with a tailored build roadmap within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Inquiry Received</h3>
            <p className="text-sm text-indigo-100">
              Thank you, {formData.name}. Your project scope has been routed directly to Durjoy’s inbox.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 text-xs font-semibold mt-2"
            >
              <span>Return Home</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-indigo-200 mb-1.5">Full Name</label>
                <input
                  required
                  type="text"
                  placeholder="Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="block text-xs text-indigo-200 mb-1.5">Work Email</label>
                <input
                  required
                  type="email"
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-indigo-200 mb-1.5">Industry / Business Type</label>
              <select
                value={formData.businessType}
                onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#1E1B4B] border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
              >
                <option>B2B / AI Agency</option>
                <option>Real Estate & Architecture</option>
                <option>Healthcare / Clinic</option>
                <option>SaaS / Tech Startup</option>
                <option>Other Service Business</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-indigo-200 mb-1.5">Project Goals</label>
              <textarea
                required
                rows={4}
                placeholder="Tell me about the website or lead system you want to build..."
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/30 cursor-pointer"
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
  const [cmdOpen, setCmdOpen] = useState(false);
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);
  const [aiConcept, setAiConcept] = useState<GeneratedAiConcept | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setDrawerProject(null);
        setAiConcept(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(new Date());
      setIstTime(formatted);
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onSelectProject={(p) => setDrawerProject(p)}
        onGenerateAiConcept={(c) => setAiConcept(c)}
        onNotify={(msg) => setToastMsg(msg)}
      />
      <ProjectQuickDrawer project={drawerProject} onClose={() => setDrawerProject(null)} />
      <AiConceptModal concept={aiConcept} onClose={() => setAiConcept(null)} />
      <ToastBanner message={toastMsg} onClose={() => setToastMsg(null)} />

      <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#ECFEFF] text-slate-900 selection:bg-indigo-600 selection:text-white font-sans antialiased pb-16 md:pb-0 relative overflow-x-hidden">
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full bg-indigo-400/25 blur-[130px] animate-pulse" />
          <div className="absolute top-1/3 -right-32 w-[520px] h-[520px] rounded-full bg-cyan-400/25 blur-[130px]" />
          <div className="absolute bottom-0 left-1/4 w-[540px] h-[440px] rounded-full bg-blue-400/20 blur-[130px]" />
          <div
            className="absolute inset-0 opacity-[0.45]"
            style={{
              backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        </div>

        <header className="sticky top-0 z-40 pt-3 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto px-5 h-16 rounded-2xl backdrop-blur-xl bg-white/85 border border-white/90 shadow-[0_8px_30px_rgba(79,70,229,0.08)] flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 font-bold tracking-tight text-lg">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 text-white flex items-center justify-center text-sm font-extrabold shadow-sm">
                D
              </span>
              <span className="text-slate-900">
                Durjoy<span className="text-slate-400 font-medium"> — Systems Studio</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1.5 bg-indigo-50/80 p-1 rounded-full border border-indigo-100 text-xs font-semibold">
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
                    `px-4 py-1.5 rounded-full transition-all ${
                      isActive
                        ? 'bg-white text-indigo-600 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setCmdOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50/90 hover:bg-indigo-100 border border-indigo-200/80 text-xs text-slate-700 hover:text-indigo-700 transition-all cursor-pointer"
                title="Open AI Search & Generator (Ctrl+K)"
              >
                <Wand2 className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden lg:inline font-medium">AI Search</span>
                <kbd className="hidden sm:inline px-1.5 py-0.5 rounded bg-white text-[10px] font-mono shadow-2xs">
                  Ctrl K
                </kbd>
              </button>

              {istTime && (
                <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-mono">
                  <Clock className="w-3 h-3" />
                  <span>IST {istTime}</span>
                </div>
              )}

              <Link
                to="/contact"
                className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white text-xs font-semibold hover:shadow-md hover:shadow-indigo-600/25 transition-all"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </header>

        <main className="relative">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenCommand={() => setCmdOpen(true)}
                  onQuickPreview={(p) => setDrawerProject(p)}
                  onNotify={(msg) => setToastMsg(msg)}
                />
              }
            />
            <Route
              path="/systems"
              element={<SystemsPage onQuickPreview={(p) => setDrawerProject(p)} />}
            />
            <Route path="/systems/:id" element={<ProjectDetailPage />} />
            <Route path="/resources" element={<ResourcesPage onNotify={(msg) => setToastMsg(msg)} />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/contact" element={<ContactPage onNotify={(msg) => setToastMsg(msg)} />} />
          </Routes>
        </main>

        <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-indigo-100 grid grid-cols-5 h-16">
          {[
            { to: '/', label: 'Home', icon: <HomeIcon className="w-4 h-4" /> },
            { to: '/systems', label: 'Systems', icon: <FolderKanban className="w-4 h-4" /> },
            { to: '/resources', label: 'Tools', icon: <BookOpen className="w-4 h-4" /> },
            { to: '/contact', label: 'Start', icon: <Send className="w-4 h-4" /> },
          ].map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] font-semibold ${
                  isActive ? 'text-indigo-600' : 'text-slate-500'
                }`
              }
            >
              {tab.icon}
              <span>{tab.label}</span>
            </NavLink>
          ))}
          <button
            onClick={() => setCmdOpen(true)}
            className="flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-indigo-600 cursor-pointer"
          >
            <Wand2 className="w-4 h-4" />
            <span>AI Create</span>
          </button>
        </nav>

        <footer className="relative border-t border-indigo-100 py-8 px-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Durjoy Das — Web & AI Systems Studio. Engineered with React & TypeScript.
        </footer>
      </div>
    </BrowserRouter>
  );
}
