'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * StackingImageSections — Professional scroll-stacking (Apple style)
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * Per user's latest request:
 *   1. "Complete Protection Package" text is ABOVE the images (not on image)
 *   2. Images shown FULLY — no cropping (object-contain)
 *   3. Professional design like Apple / world top companies
 *
 * Structure:
 *   - Section header (title + subtitle) — normal flow, ABOVE the stacking area
 *   - Stacking area — sticky pinned, panels stack on scroll
 *   - Each panel: dark background + full image (object-contain) + text overlay at bottom
 *
 * Scroll-stacking technique:
 *   - Container is (N+1) × 100vh — provides scroll space
 *   - Inner wrapper is position: sticky → pins to top
 *   - Each panel: position:absolute, Y driven by scrollYProgress
 *   - Panel slides from 100% (below) → 0% (covers previous)
 *   - Previous panel stays behind, sharp (no blur)
 */

interface StackItem {
  key: string;
  title: string;
  titleHindi: string;
  description: string;
  price: string;
  image: string;
  href: string;
  accentColor: string;
}

const STACK_ITEMS: StackItem[] = [
  {
    key: 'health',
    title: 'Health Insurance',
    titleHindi: 'हेल्थ इंश्योरेंस',
    description: 'Apne parivaar ki health ki raksha karein — Cashless Ilaj, Family Floater, Hospital ke pehle aur baad ka kharcha',
    price: '₹499/mo',
    image: '/images/category-cards/health-stack.jpg',
    href: '/health-insurance',
    accentColor: '#22D3EE',
  },
  {
    key: 'life',
    title: 'Life Insurance',
    titleHindi: 'लाइफ इंश्योरेंस',
    description: 'Apne parivaar ka future secure karein — Term Plans, Investment Plans, Critical Illness Cover',
    price: '₹489/mo',
    image: '/images/category-cards/life-stack.jpg',
    href: '/life-insurance',
    accentColor: '#A5D8FF',
  },
  {
    key: 'car',
    title: 'Car Insurance',
    titleHindi: 'कार इंश्योरेंस',
    description: 'Poori car coverage — Comprehensive Cover, Zero Depreciation, Roadside Assistance',
    price: '₹2,094/yr',
    image: '/images/category-cards/car-stack.jpg',
    href: '/car-insurance',
    accentColor: '#14A374',
  },
  {
    key: 'bike',
    title: 'Bike Insurance',
    titleHindi: 'बाइक इंश्योरेंस',
    description: 'Poori bike suraksha — Third Party Cover, Comprehensive Plan, Add-on Covers',
    price: '₹714/yr',
    image: '/images/category-cards/bike-stack.jpg',
    href: '/bike-insurance',
    accentColor: '#4B99C9',
  },
  {
    key: 'travel',
    title: 'Travel Insurance',
    titleHindi: 'ट्रैवल इंश्योरेंस',
    description: 'Bina tension ki yatra — Medical Emergency, Trip Cancellation, Lost Baggage cover',
    price: '₹256/trip',
    image: '/images/category-cards/travel-stack.jpg',
    href: '/travel-insurance',
    accentColor: '#7DD3FC',
  },
  {
    key: 'home',
    title: 'Home Insurance',
    titleHindi: 'होम इंश्योरेंस',
    description: 'Apni sabse badi sampatti ki raksha karein — Structure Cover, Contents Insurance, Natural Disaster',
    price: '₹1,500/yr',
    image: '/images/category-cards/home-stack.jpg',
    href: '/home-insurance',
    accentColor: '#1F7AE8',
  },
];

/* ── Individual panel with scroll-driven Y position ─────────────────────── */
function StackPanel({
  item,
  index,
  total,
  scrollYProgress,
}: {
  item: StackItem;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  // Each panel slides up during its segment: [(i-1)/N, i/N]
  // Panel 1 (index 0): always at 0 (base, visible from start)
  // Panel 2 (index 1): slides from 100%→0% during [0/6, 1/6]
  // Panel 3 (index 2): slides from 100%→0% during [1/6, 2/6]
  // etc. — continuous motion, no dead zones
  const segStart = index === 0 ? 0 : (index - 1) / total;
  const segEnd = index / total;

  const y = useTransform(
    scrollYProgress,
    [0, segStart, segEnd, 1],
    index === 0
      ? ['0%', '0%', '0%', '0%']
      : ['100%', '100%', '0%', '0%']
  );

  return (
    <motion.div
      className="absolute top-0 left-0 w-full h-full overflow-hidden will-change-transform stacking-panel"
      style={{
        y,
        zIndex: index + 1,
        // No dark background — image fills the entire panel
        background: '#000000',
      }}
    >
      {/* ═══ FULL IMAGE — object-cover fills viewport completely ═══
          Images are 16:9 (matching desktop viewport), so NO cropping
          on desktop. On mobile, slight side crop but center stays visible.
          NO dark letterbox bars — image fills entire screen. */}
      <Link href={item.href} className="block absolute inset-0 w-full h-full group" prefetch={false}>
        { }
        <img
          src={item.image}
          alt={`${item.title} — premium protection hero`}
          className="w-full h-full object-cover"
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      </Link>

      {/* ═══ Subtle gradient at bottom ONLY — for text readability ═══
          NOT a dark section — just a fade from transparent to dark
          at the very bottom so text is readable. Image stays fully visible. */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, transparent 38%, rgba(6, 13, 31,0.42) 64%, rgba(6, 13, 31,0.80) 84%, rgba(6, 13, 31,0.92) 100%)',
        }}
      />

      {/* ═══ Text overlay — at the BOTTOM, on the image ═══
          pb-24 on mobile lifts price/CTA above the floating WhatsApp
          & scroll-to-top buttons (fixed bottom corners, ~72px zone). */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-8 sm:px-12 md:px-16 lg:px-20 pb-28 sm:pb-10 md:pb-12 pt-6">
        <div className="relative max-w-4xl mx-auto">
          {/* Accent line + category number */}
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-12 h-0.5 rounded-full shrink-0"
              style={{ background: item.accentColor, boxShadow: `0 0 12px ${item.accentColor}` }}
            />
            <span
              className="font-mono text-xs tracking-widest uppercase shrink-0 px-2 py-1 rounded-md"
              style={{
                color: item.accentColor,
                background: 'rgba(6, 13, 31, 0.55)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
                border: `1px solid ${item.accentColor}55`,
              }}
            >
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          {/* Title + Hindi */}
          <div className="flex flex-wrap items-baseline gap-3 mb-3" style={{ textShadow: '0 2px 16px rgba(0,0,0,0.55)' }}>
            <h2
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight"
            >
              {item.title}
            </h2>
            <span className="text-lg sm:text-xl text-white/50 font-body">
              {item.titleHindi}
            </span>
          </div>

          {/* Description */}
          <p
            className="text-base sm:text-lg md:text-xl text-white/70 font-body leading-relaxed mb-6 max-w-2xl"
            style={{ textShadow: '0 1px 10px rgba(0,0,0,0.45), 0 2px 24px rgba(0,0,0,0.35)' }}
          >
            {item.description}
          </p>

          {/* Price + CTA */}
          <div className="flex items-center gap-5 flex-wrap" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.45)' }}>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-white">
              {item.price}
            </span>
            <Link
              href={item.href}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 hover:gap-3"
              style={{
                background: item.accentColor,
                color: '#050507',
                boxShadow: `0 4px 20px ${item.accentColor}40`,
              }}
              prefetch={false}
            >
              Explore Plans
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll hint — only on the first panel */}
      {index === 0 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 z-20 pointer-events-none">
          <span className="font-mono text-[10px] tracking-widest uppercase">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
          />
        </div>
      )}
    </motion.div>
  );
}

/* ── Main component ─────────────────────────────────────────────────────── */
export default function StackingImageSections() {
  const containerRef = useRef<HTMLDivElement>(null);
  const total = STACK_ITEMS.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <>
      {/* ═══ SECTION HEADER — ABOVE the stacking area (NOT on image) ═══
          Normal flow, dark premium background like Apple's product pages.
          This is where "Complete Protection Package" title lives. */}
      <section className="relative w-full py-20 md:py-28 text-center bg-[#F5F8FF] dark:bg-[#0A1128]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <div className="w-12 h-0.5 rounded-full bg-[#9FD5FF]" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#9FD5FF]">
              6 Categories
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-[#0A1128] dark:text-white tracking-tight mb-5"
          >
            Complete Protection{' '}
            <span style={{ color: '#9FD5FF' }}>Package</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-[#2A3A5C] dark:text-white/60 font-body max-w-2xl mx-auto"
          >
            Har zaroorat ke liye insurance — 51+ insurers se AI ki salah par plan
          </motion.p>
        </div>
      </section>

      {/* ═══ STACKING AREA — pinned scroll with full images ═══
          Height = total × 80vh (not 100vh) to reduce scroll "jam" feeling.
          Each panel transitions in 80vh of scroll instead of 100vh. */}
      <section
        ref={containerRef}
        className="relative w-full"
        style={{ height: `${total * 80}vh` }}
      >
        {/* Sticky inner wrapper — pins to top during entire scroll */}
        <div
          className="sticky top-0 w-full h-screen overflow-hidden stacking-section"
          style={{ zIndex: 1 }}
        >
          {/* Stacking panels */}
          {STACK_ITEMS.map((item, index) => (
            <StackPanel
              key={item.key}
              item={item}
              index={index}
              total={total}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </section>
    </>
  );
}
