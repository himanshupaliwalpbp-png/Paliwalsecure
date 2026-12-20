'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Users,
  MapPin,
  IndianRupee,
  Star,
  Shield,
  ShieldCheck,
  TrendingUp,
  ChevronDown,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';

/* ═══════════════════════════════════════════════════════════════════════════
   HERO NEXUS — v23 "MIDNIGHT NEXUS"
   Brand-new dark electric-blue hero. Centered cinematic layout:
   live ticker → kinetic headline → AI Adviser console (4-step) →
   floating bento chips → trust rail → scroll cue.

   NOTE: All state, handlers, API calls and localization are identical to
   the previous HeroAdvisor — zero functional changes, pure new style.
   ═══════════════════════════════════════════════════════════════════════════ */

// ── Types ──────────────────────────────────────────────────────────────────────
interface AdvisorFormData {
  age: number;
  familySize: number;
  city: string;
  budget: number;
}

interface PlanRecommendation {
  insurer: string;
  plan: string;
  monthlyPremium: string;
  sumInsured: string;
  whyItFits: string;
  claimRatio: string;
  rating: number;
}

interface AdvisorResult {
  success: boolean;
  plans?: PlanRecommendation[];
  advisorMessage?: string;
  followUpQuestion?: string;
  leadId?: string;
}

type Step = 1 | 2 | 3 | 4;

// ── Indian Cities for autocomplete ─────────────────────────────────────────────
const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Kolkata', 'Pune', 'Jaipur', 'Ahmedabad', 'Lucknow',
  'Chandigarh', 'Indore', 'Bhopal', 'Coimbatore', 'Kochi',
  'Nagpur', 'Surat', 'Vadodara', 'Visakhapatnam', 'Kota',
];

// ── Animation Variants ─────────────────────────────────────────────────────────
const easeOutQuart: [number, number, number, number] = [0.16, 1, 0.3, 1];

const stepVariants: Variants = {
  enter: { opacity: 0, x: 40, filter: 'blur(6px)' },
  center: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.45, ease: easeOutQuart } },
  exit: { opacity: 0, x: -40, filter: 'blur(6px)', transition: { duration: 0.25, ease: 'easeIn' as const } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.12, duration: 0.5, ease: easeOutQuart },
  }),
};

const heroStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};

const heroChild: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: easeOutQuart },
  },
};

// ── Star Rating (cyan on midnight) ────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3;
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < fullStars
              ? 'text-[#7DE3FF] fill-[#7DE3FF]'
              : i === fullStars && hasHalf
              ? 'text-[#7DE3FF] fill-[#7DE3FF]/50'
              : 'text-[#A7B7D6]/30'
          }`}
        />
      ))}
      <span className="ml-1 text-xs text-[#A7B7D6] font-body tabular-nums">{rating.toFixed(1)}</span>
    </div>
  );
}

// ── Component ──────────────────────────────────────────────────────────────────
export default function HeroNexus() {
  const { language } = useLanguage();

  // Form state (identical logic)
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<AdvisorFormData>({
    age: 30,
    familySize: 2,
    city: '',
    budget: 2000,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [citySuggestions, setCitySuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Live social-proof ticker
  const [tickerIdx, setTickerIdx] = useState(0);

  // Results state
  const [result, setResult] = useState<AdvisorResult | null>(null);
  const [showResults, setShowResults] = useState(false);

  const isHindi = language === 'hi';
  const isEnglish = language === 'en';

  // ── Rotating social-proof messages ────────────────────────────────────
  const tickerMessages = isHindi
    ? ['अभी-अभी: जयपुर परिवार ने ₹42,000 बचाए', '51+ बीमाकर्ताओं से तुलना लाइव', 'InsureGPT ने आज 300+ सवालों के जवाब दिए', 'क्लेम सहायता 24×7 उपलब्ध']
    : isEnglish
      ? ['Just now: Jaipur family saved ₹42,000', 'Comparing 51+ insurers live', 'InsureGPT answered 300+ questions today', 'Claims support available 24×7']
      : ['Abhi-abhi: Jaipur family ne ₹42,000 bachaye', '51+ insurers se live comparison', 'InsureGPT ne aaj 300+ sawaalon ke jawaab diye', 'Claims support 24×7 available'];

  useEffect(() => {
    const id = setInterval(() => setTickerIdx((i) => (i + 1) % 4), 4200);
    return () => clearInterval(id);
  }, []);

  // ── Localized strings ─────────────────────────────────────────────────
  const trustBadgeText = isHindi ? '200+ भारतीय परिवारों का भरोसा' : isEnglish ? 'Trusted by 200+ Indian Families' : '200+ Indian Parivaron ka Bharosa';

  const headlineAccent = 'Intelligence';
  const headlineBefore = 'Insurance';
  const headlineAfter = isHindi ? 'Modern India ke liye' : isEnglish ? 'for Modern India' : 'Modern India ke liye';

  const subtext = isHindi
    ? 'AI-powered insights aur personalized protection strategies ke saath families, professionals, aur business owners ko smarter insurance decisions lene mein madad karte hain.'
    : isEnglish
      ? 'We help families, professionals, and business owners make smarter insurance decisions with AI-powered insights and personalized protection strategies.'
      : 'AI-powered insights aur personalized protection strategies ke saath families, professionals, aur business owners ko smarter insurance decisions lene mein madad karte hain.';

  const socialProof1Val = '4.9/5';
  const socialProof1Label = isHindi ? 'क्लाइंट रेटिंग' : isEnglish ? 'Client Rating' : 'Client Rating';
  const socialProof2Val = '24/7';
  const socialProof2Label = isHindi ? 'सहायता' : isEnglish ? 'Support' : 'Support';

  const stepLabels: Record<Step, string> = isHindi
    ? { 1: 'Aapki umar?', 2: 'Parivaar ki sankhya?', 3: 'Shehar?', 4: 'Masik budget?' }
    : isEnglish
      ? { 1: 'Your age?', 2: 'Family size?', 3: 'Your city?', 4: 'Monthly budget?' }
      : { 1: 'Aapki umar?', 2: 'Parivaar ki sankhya?', 3: 'Shehar?', 4: 'Masik budget?' };

  const getPlanLabel = isHindi ? 'Mera plan lo →' : isEnglish ? 'Get my plan →' : 'Mera plan lo →';
  const orDivider = isHindi ? '─ ya ─' : isEnglish ? '─ or ─' : '─ ya ─';
  const whatsAppInstead = isHindi ? 'WhatsApp par baat karein' : isEnglish ? 'WhatsApp instead' : 'WhatsApp par baat karein';

  // Results view localized strings
  const resultsTitle = isHindi ? 'AI Recommendations' : isEnglish ? 'Your AI Recommendations' : 'AI Recommendations';
  const resultsSubtitle = isHindi
    ? 'Aapke profile ke liye top plans'
    : isEnglish
      ? 'Top plans picked for your profile'
      : 'Aapke profile ke liye top plans';
  const advisorMessageLabel = isHindi ? 'Advisor ka sandesh' : isEnglish ? "Advisor's Note" : 'Advisor ka sandesh';
  const followUpLabel = isHindi ? 'Aage ka sawaal' : isEnglish ? 'Follow-up Question' : 'Aage ka sawaal';
  const whatsappCTA = isHindi
    ? 'WhatsApp par detail mein baat karein'
    : isEnglish
      ? 'Discuss details on WhatsApp'
      : 'WhatsApp par detail mein baat karein';
  const startOverLabel = isHindi ? 'Phir se shuru karein' : isEnglish ? 'Start Over' : 'Phir se shuru karein';
  const claimRatioLabel = isHindi ? 'Claim Settlement Ratio' : isEnglish ? 'Claim Settlement Ratio' : 'Claim Settlement Ratio';
  const whyFitsLabel = isHindi ? 'Yeh kyun fit hai' : isEnglish ? 'Why it fits you' : 'Yeh kyun fit hai';
  const sumInsuredLabel = isHindi ? 'Sum Insured' : isEnglish ? 'Sum Insured' : 'Sum Insured';
  const premiumLabel = isHindi ? 'Masik premium' : isEnglish ? 'Monthly premium' : 'Masik premium';
  const noPlansMsg = isHindi
    ? 'Abhi plans nahi mil paaye. WhatsApp par baat karein!'
    : isEnglish
      ? 'Could not fetch plans right now. Chat with us on WhatsApp!'
      : 'Abhi plans nahi mil paaye. WhatsApp par baat karein!';

  // ── Handlers (identical logic) ──────────────────────────────────────────
  const handleNext = useCallback(() => {
    if (step < 4) setStep((s) => (s + 1) as Step);
  }, [step]);

  const handleBack = useCallback(() => {
    if (step > 1) setStep((s) => (s - 1) as Step);
  }, [step]);

  const handleCityInput = useCallback((value: string) => {
    setFormData((prev) => ({ ...prev, city: value }));
    if (value.length > 0) {
      const filtered = INDIAN_CITIES.filter((c) =>
        c.toLowerCase().startsWith(value.toLowerCase())
      ).slice(0, 5);
      setCitySuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }, []);

  const selectCity = useCallback((city: string) => {
    setFormData((prev) => ({ ...prev, city }));
    setShowSuggestions(false);
  }, []);

  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true);
    setShowResults(true);
    setResult(null);
    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data: AdvisorResult = await res.json();
      setResult(data);
    } catch {
      setResult({ success: false, plans: [], advisorMessage: noPlansMsg });
    }
    setIsSubmitting(false);
  }, [formData, noPlansMsg]);

  const handleStartOver = useCallback(() => {
    setShowResults(false);
    setResult(null);
    setStep(1);
    setFormData({ age: 30, familySize: 2, city: '', budget: 2000 });
  }, []);

  const progressPercent = (step / 4) * 100;

  // ── Family size options ────────────────────────────────────────────────
  const familySizes = [1, 2, 3, 4, 5, 6];

  // ── Results View — midnight glass ──────────────────────────────────────
  const renderResults = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOutQuart }}
      className="nx-console-card p-6 sm:p-8"
    >
      {/* Header */}
      <div className="flex items-center gap-3.5 mb-6">
        <div className="w-11 h-11 rounded-2xl bg-[#2E6BFF]/20 border border-[#2E6BFF]/40 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-[#7DE3FF]" />
        </div>
        <div>
          <h2 className="text-xl font-medium text-[#F5F8FF] font-display">{resultsTitle}</h2>
          <p className="text-xs text-[#A7B7D6] font-body mt-0.5">{resultsSubtitle}</p>
        </div>
      </div>

      {/* Loading */}
      {isSubmitting && !result && (
        <div className="flex flex-col items-center py-12 gap-4">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 rounded-full bg-[#2E6BFF]/30 blur-md animate-pulse" />
            <div className="w-12 h-12 border-2 border-[#2E6BFF]/25 border-t-[#7DE3FF] rounded-full animate-spin relative" />
          </div>
          <p className="text-sm text-[#A7B7D6] font-body">Analyzing...</p>
        </div>
      )}

      {/* Plans */}
      {result && result.plans && result.plans.length > 0 && (
        <div className="space-y-4">
          {result.plans.map((plan, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="p-5 rounded-xl bg-[#0A1533]/80 border border-[#2E6BFF]/20 hover:border-[#38BDF8]/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-[#F5F8FF] font-display">{plan.insurer}</h3>
                  <p className="text-sm text-[#A7B7D6] font-body">{plan.plan}</p>
                </div>
                <StarRating rating={plan.rating} />
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-[#7C8DB5] font-body text-xs">{sumInsuredLabel}</span>
                  <p className="font-semibold text-[#F5F8FF] font-body tabular-nums">{plan.sumInsured}</p>
                </div>
                <div>
                  <span className="text-[#7C8DB5] font-body text-xs">{premiumLabel}</span>
                  <p className="font-semibold text-[#F5F8FF] font-body tabular-nums">{plan.monthlyPremium}</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[#2E6BFF]/15 space-y-1.5">
                <p className="text-xs text-[#A7B7D6] font-body">
                  <span className="font-medium text-[#7DE3FF]">{whyFitsLabel}:</span> {plan.whyItFits}
                </p>
                <p className="text-xs text-[#A7B7D6] font-body">
                  <span className="font-medium text-[#7DE3FF]">{claimRatioLabel}:</span> {plan.claimRatio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {result && result.advisorMessage && (
        <div className="mt-4 p-4 bg-[#2E6BFF]/10 rounded-xl border border-[#2E6BFF]/30">
          <p className="text-sm font-medium text-[#7DE3FF] font-body mb-1">{advisorMessageLabel}</p>
          <p className="text-sm text-[#A7B7D6] font-body">{result.advisorMessage}</p>
        </div>
      )}

      {result && result.followUpQuestion && (
        <div className="mt-3 p-4 bg-[#22D3EE]/10 rounded-xl border border-[#22D3EE]/30">
          <p className="text-sm font-medium text-[#7DE3FF] font-body mb-1">{followUpLabel}</p>
          <p className="text-sm text-[#A7B7D6] font-body">{result.followUpQuestion}</p>
        </div>
      )}

      {result && (!result.plans || result.plans.length === 0) && (
        <div className="text-center py-8">
          <p className="text-[#A7B7D6] font-body">{noPlansMsg}</p>
        </div>
      )}

      {/* Action buttons */}
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <a
          href="https://wa.me/919257877312"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-colors shadow-[0_0_24px_-6px_rgba(16,185,129,0.6)] font-body"
        >
          <MessageCircle className="w-4 h-4" />
          {whatsappCTA}
        </a>
        <button
          onClick={handleStartOver}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-[#2E6BFF]/40 text-[#F5F8FF] font-medium text-sm hover:bg-[#2E6BFF]/20 transition-colors font-body"
        >
          {startOverLabel}
        </button>
      </div>
    </motion.div>
  );

  return (
    <section
      id="advisor-form"
      className="nx-hero relative overflow-hidden"
    >
      {/* ═══ MIDNIGHT CANVAS — glow orbs + blueprint grid + spotlight + grain ═══ */}
      <div className="nx-orbs" aria-hidden="true">
        <div className="nx-orb nx-orb-a" />
        <div className="nx-orb nx-orb-b" />
        <div className="nx-orb nx-orb-c" />
      </div>
      <div className="nx-grid" aria-hidden="true" />
      <div className="nx-spotlight" aria-hidden="true" />
      <div className="nx-grain" aria-hidden="true" />

      {/* Horizon glow line at bottom */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent" aria-hidden="true" />

      {/* ── Main Content — centered cinematic stack ─────────────────── */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 lg:pt-32 lg:pb-24">
        <motion.div variants={heroStagger} initial="hidden" animate="visible" className="max-w-3xl mx-auto text-center">

          {/* Live ticker */}
          <motion.div variants={heroChild} className="mb-6 flex justify-center">
            <span className="nx-ticker" role="status" aria-live="polite">
              <span className="nx-ticker-dot" />
              <span key={tickerIdx} className="nx-ticker-text">{tickerMessages[tickerIdx]}</span>
            </span>
          </motion.div>

          {/* Headline — kinetic gradient */}
          <motion.h1 variants={heroChild} className="nx-headline mb-6">
            {headlineBefore}{' '}
            <span className="nx-headline-accent">{headlineAccent}</span>
            <br className="hidden sm:block" />
            {' '}{headlineAfter}
          </motion.h1>

          {/* Subtext */}
          <motion.p variants={heroChild} className="nx-sub mb-10 lg:mb-12 max-w-2xl mx-auto">
            {subtext}
          </motion.p>
        </motion.div>

        {/* ═══ CENTER: AI Adviser console + floating bento chips ═══ */}
        <div className="relative max-w-xl mx-auto">
          {/* Floating bento chips — desktop only, absolute around console */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="nx-chip absolute -top-8 -left-40 hidden xl:block z-10"
          >
            <div className="text-[10px] text-[#7C8DB5] font-body uppercase tracking-wider mb-0.5">Savings This Year</div>
            <div className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#7DE3FF] to-[#2E6BFF] font-display tabular-nums">₹45,000</div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            className="nx-chip absolute -bottom-6 -left-32 hidden xl:block z-10"
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#7DE3FF]" />
              <div>
                <div className="text-[10px] text-[#7C8DB5] font-body uppercase tracking-wider">Claims Settled</div>
                <div className="text-lg font-semibold text-[#F5F8FF] font-display tabular-nums">100%</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="nx-chip absolute -top-4 -right-40 hidden xl:block z-10"
          >
            <div className="flex items-center gap-2.5">
              <TrendingUp className="w-4 h-4 text-[#7DE3FF]" />
              <div>
                <div className="text-[10px] text-[#7C8DB5] font-body uppercase tracking-wider">Protection Score</div>
                <div className="text-lg font-semibold text-[#F5F8FF] font-display tabular-nums">87<span className="text-[#7C8DB5] text-xs font-normal">/100</span></div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
            className="nx-chip absolute -bottom-10 -right-32 hidden xl:block z-10"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-3 h-3 text-[#7DE3FF] fill-[#7DE3FF] -ml-0.5 first:ml-0" />
                ))}
              </div>
              <div className="text-sm font-semibold text-[#F5F8FF] font-display tabular-nums">4.9/5</div>
            </div>
          </motion.div>

          {/* Console — form / results swap */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: easeOutQuart, delay: 0.35 }}
          >
            <AnimatePresence mode="wait">
              {showResults ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
                  transition={{ duration: 0.4, ease: easeOutQuart }}
                >
                  {renderResults()}
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
                  transition={{ duration: 0.4, ease: easeOutQuart }}
                >
                  {/* AI Quick Adviser — midnight console */}
                  <div id="quick-adviser-card" className="nx-console">
                    {/* Header row */}
                    <div className="flex items-center gap-3 px-6 sm:px-7 py-5 nx-hairline-b">
                      <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#2E6BFF] to-[#0A2E8C] flex items-center justify-center shadow-[0_0_20px_-4px_rgba(46,107,255,0.8)]">
                        <Sparkles className="w-4 h-4 text-[#EAF4FF]" />
                        <div className="absolute inset-0 rounded-xl bg-[#38BDF8]/20 blur-md -z-10" />
                      </div>
                      <span className="text-sm font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase font-body">
                        AI Quick Adviser
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2E6BFF]/15 text-[10px] font-semibold text-[#7DE3FF] border border-[#2E6BFF]/40">
                        <Sparkles className="w-2.5 h-2.5" />
                        AI
                      </span>
                      <div className="ml-auto text-xs text-[#7C8DB5] font-body tabular-nums">
                        {step}/4
                      </div>
                    </div>

                    {/* Progress — electric */}
                    <div className="px-6 sm:px-7 pt-4">
                      <div className="h-1 rounded-full bg-[#F5F8FF]/10 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-[#2E6BFF] via-[#38BDF8] to-[#7DE3FF] shadow-[0_0_10px_rgba(56,189,248,0.7)]"
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercent}%` }}
                          transition={{ duration: 0.6, ease: easeOutQuart }}
                        />
                      </div>
                    </div>

                    {/* Step content */}
                    <div className="px-6 sm:px-7 py-8 min-h-[260px] flex flex-col justify-center">
                      <AnimatePresence mode="wait">
                        {/* STEP 1: Age */}
                        {step === 1 && (
                          <motion.div key="step1" variants={stepVariants} initial="enter" animate="center" exit="exit" className="flex flex-col gap-5">
                            <label className="text-xl font-medium text-[#F5F8FF] tracking-tight font-display">
                              {stepLabels[1]}
                            </label>
                            <div className="relative">
                              <Input
                                type="number"
                                min={18}
                                max={75}
                                value={formData.age}
                                onChange={(e) => setFormData((p) => ({ ...p, age: Number(e.target.value) }))}
                                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                                placeholder="25 - 65"
                                className="nx-input h-14 text-xl bg-transparent border-0 border-b border-[#F5F8FF]/20 rounded-none focus:border-[#38BDF8] focus:ring-0 px-0 text-[#F5F8FF] placeholder:text-[#7C8DB5] transition-colors duration-300 font-body"
                              />
                              <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[#7C8DB5] text-sm font-body">yrs</span>
                            </div>
                          </motion.div>
                        )}

                        {/* STEP 2: Family size */}
                        {step === 2 && (
                          <motion.div key="step2" variants={stepVariants} initial="enter" animate="center" exit="exit" className="flex flex-col gap-5">
                            <label className="text-xl font-medium text-[#F5F8FF] tracking-tight font-display">
                              {stepLabels[2]}
                            </label>
                            <div className="flex gap-2.5 flex-wrap">
                              {familySizes.map((size) => (
                                <button
                                  key={size}
                                  onClick={() => setFormData((p) => ({ ...p, familySize: size }))}
                                  className={`flex items-center gap-2 px-5 py-3.5 rounded-xl border transition-all duration-300 font-body ${
                                    formData.familySize === size
                                      ? 'border-[#38BDF8] bg-[#2E6BFF]/25 text-[#F5F8FF] scale-[1.03] shadow-[0_0_18px_-4px_rgba(56,189,248,0.7)]'
                                      : 'border-[#F5F8FF]/15 bg-transparent text-[#A7B7D6] hover:border-[#38BDF8]/60 hover:bg-[#2E6BFF]/10 hover:scale-[1.02]'
                                  }`}
                                >
                                  <Users className="w-4 h-4" />
                                  <span className="text-sm font-semibold">{size}</span>
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {/* STEP 3: City */}
                        {step === 3 && (
                          <motion.div key="step3" variants={stepVariants} initial="enter" animate="center" exit="exit" className="flex flex-col gap-5 relative">
                            <label className="text-xl font-medium text-[#F5F8FF] tracking-tight font-display">
                              {stepLabels[3]}
                            </label>
                            <div className="relative">
                              <MapPin className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7C8DB5]" />
                              <Input
                                type="text"
                                value={formData.city}
                                onChange={(e) => handleCityInput(e.target.value)}
                                onFocus={() => { if (citySuggestions.length > 0) setShowSuggestions(true); }}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                                placeholder="Type your city..."
                                className="nx-input h-14 text-xl bg-transparent border-0 border-b border-[#F5F8FF]/20 rounded-none focus:border-[#38BDF8] focus:ring-0 pl-7 px-0 text-[#F5F8FF] placeholder:text-[#7C8DB5] transition-colors duration-300 font-body"
                              />
                            </div>
                            {showSuggestions && (
                              <div className="absolute top-full left-0 right-0 mt-2 z-20 rounded-xl border border-[#2E6BFF]/40 bg-[#0A1533] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)]">
                                {citySuggestions.map((city) => (
                                  <button
                                    key={city}
                                    onClick={() => selectCity(city)}
                                    className="w-full px-5 py-3 text-left text-sm text-[#A7B7D6] hover:bg-[#2E6BFF]/25 hover:text-[#F5F8FF] transition-colors duration-200 font-body"
                                  >
                                    <MapPin className="w-3.5 h-3.5 inline mr-2.5 text-[#7C8DB5]" />
                                    {city}
                                  </button>
                                ))}
                              </div>
                            )}
                          </motion.div>
                        )}

                        {/* STEP 4: Budget slider */}
                        {step === 4 && (
                          <motion.div key="step4" variants={stepVariants} initial="enter" animate="center" exit="exit" className="flex flex-col gap-6">
                            <label className="text-xl font-medium text-[#F5F8FF] tracking-tight font-display">
                              {stepLabels[4]}
                            </label>
                            <div className="flex items-center gap-3">
                              <IndianRupee className="w-5 h-5 text-[#7C8DB5] shrink-0" />
                              <Slider
                                min={500}
                                max={10000}
                                step={100}
                                value={[formData.budget]}
                                onValueChange={([v]) => setFormData((p) => ({ ...p, budget: v }))}
                                className="flex-1 nx-slider"
                              />
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-[#7C8DB5] text-xs font-body tabular-nums">₹500</span>
                              <span className="text-2xl font-semibold text-[#F5F8FF] font-display tracking-tight tabular-nums">
                                ₹{formData.budget.toLocaleString('en-IN')}
                              </span>
                              <span className="text-[#7C8DB5] text-xs font-body tabular-nums">₹10,000</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Navigation buttons */}
                      <div className="flex items-center justify-between mt-8 pt-5 nx-hairline-t">
                        {step > 1 ? (
                          <button
                            onClick={handleBack}
                            className="text-sm text-[#A7B7D6] hover:text-[#F5F8FF] transition-all duration-200 hover:-translate-x-0.5 font-body"
                          >
                            ← {isHindi ? 'पीछे' : isEnglish ? 'Back' : 'Back'}
                          </button>
                        ) : (
                          <div />
                        )}

                        {step < 4 ? (
                          <button onClick={handleNext} className="nx-btn-primary">
                            {isHindi ? 'अगला' : isEnglish ? 'Next' : 'Next'}
                            <ArrowUpRight className="h-4 w-4" />
                          </button>
                        ) : (
                          <button
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className="nx-btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isSubmitting ? '...' : getPlanLabel}
                            <ArrowUpRight className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Divider + WhatsApp link */}
                    <div className="px-6 sm:px-7 pb-6">
                      <div className="flex items-center gap-3 text-[#7C8DB5] text-xs font-body">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#F5F8FF]/15 to-transparent" />
                        {orDivider}
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#F5F8FF]/15 to-transparent" />
                      </div>
                      <a
                        href="https://wa.me/919257877312"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nx-btn-ghost mt-4 w-full text-sm"
                      >
                        <MessageCircle className="w-4 h-4 relative z-[2]" />
                        <span className="relative z-[2]">{whatsAppInstead}</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ═══ Trust rail — stats + badge ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOutQuart, delay: 0.55 }}
          className="mt-14 lg:mt-16"
        >
          <div className="flex justify-center mb-7">
            <span className="nx-trust-pill">
              <Shield className="w-3.5 h-3.5 text-[#7DE3FF]" />
              {trustBadgeText}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl mx-auto">
            <div className="nx-stat">
              <div className="nx-stat-value"><em>51+</em></div>
              <div className="nx-stat-label">{isHindi ? 'बीमाकर्ता' : isEnglish ? 'Insurers' : 'Insurers'}</div>
            </div>
            <div className="nx-stat">
              <div className="nx-stat-value">{socialProof1Val}</div>
              <div className="nx-stat-label">{socialProof1Label}</div>
            </div>
            <div className="nx-stat">
              <div className="nx-stat-value">{socialProof2Val}</div>
              <div className="nx-stat-label">{socialProof2Label}</div>
            </div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-14 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-[#7C8DB5] font-body">
            {isHindi ? 'नीचे स्क्रॉल करें' : isEnglish ? 'Scroll' : 'Scroll'}
          </span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
            <ChevronDown className="w-5 h-5 text-[#38BDF8]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
