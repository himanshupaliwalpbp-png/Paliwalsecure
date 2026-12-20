'use client';

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSafeTheme } from '@/lib/safe-theme-provider';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Heart,
  Car,
  BookOpen,
  BarChart3,
  Menu,
  Globe,
  Plane,
  Home,
  Calculator,
  HelpCircle,
  Phone,
  FileText,
  MessageCircle,
  Users,
  Receipt,
  Instagram,
  Sparkles,
  X,
  PiggyBank,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';
import { useLanguage, type Language } from '@/lib/i18n';
import SkyToggle from '@/components/ui/sky-toggle';
import { openInsureGPT } from '@/lib/insuregpt-state';

/* ────────────────────────────────────────────────────────────────────────────
   HinglishToggleButton — cycles: En → हिंदी → Hinglish
   Premium pill-shaped toggle with smooth transitions
   ──────────────────────────────────────────────────────────────────────────── */
const LANG_CYCLE: { value: Language; labelKey: string }[] = [
  { value: 'en', labelKey: 'v2.header.langEn' },
  { value: 'hi', labelKey: 'v2.header.langHi' },
  { value: 'hinglish', labelKey: 'v2.header.langHinglish' },
];

function HinglishToggleButton() {
  const { language, setLanguage, t } = useLanguage();
  const { resolvedTheme } = useSafeTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  // v23 MIDNIGHT NEXUS: header sits on the midnight canvas — always use the
  // light-text (dark-mode) variant for readable contrast.
  const isLight = false;
  void resolvedTheme;
  const currentIndex = LANG_CYCLE.findIndex((l) => l.value === language);
  const nextIndex = (currentIndex + 1) % LANG_CYCLE.length;

  const handleCycle = useCallback(() => {
    setLanguage(LANG_CYCLE[nextIndex].value);
  }, [nextIndex, setLanguage]);

  const currentLabel =
    currentIndex >= 0 ? t(LANG_CYCLE[currentIndex].labelKey) : 'En';

  return (
    <button
      onClick={handleCycle}
      className={`group relative flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-semibold transition-all duration-300 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5CFF]/40 focus-visible:ring-offset-1 ${
        isLight
          ? 'bg-[#F5F8FF] border-[rgba(10, 17, 40,0.08)] text-[#2A3A5C] hover:border-[rgba(10, 17, 40,0.16)] hover:text-[#0A1128]'
          : 'bg-white/[0.04] border-[rgba(245, 248, 255,0.10)] text-[#A7B7D6] hover:bg-white/[0.08] hover:border-[rgba(245, 248, 255,0.20)] hover:text-[#F5F8FF]'
      }`}
      aria-label={`Language: ${currentLabel}. Click to switch.`}
    >
      <Globe className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-12" />
      <span>{currentLabel}</span>
    </button>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   Navigation links configuration
   ──────────────────────────────────────────────────────────────────────────── */

interface NavLink {
  href: string;
  labelKey: string;
  label: string;
  icon: React.ElementType;
  highlight?: boolean;
}

const NAV_LINKS: NavLink[] = [
  {
    href: '/health-insurance',
    labelKey: 'nav.healthInsurance',
    label: 'Health',
    icon: Heart,
  },
  {
    href: '/car-insurance',
    labelKey: 'v2.header.motorInsurance',
    label: 'Motor',
    icon: Car,
  },
  {
    href: '/life-insurance',
    labelKey: 'nav.lifeInsurance',
    label: 'Life',
    icon: Shield,
  },
  {
    href: '/travel-insurance',
    labelKey: 'nav.travelInsurance',
    label: 'Travel',
    icon: Plane,
  },
  {
    href: '/home-insurance',
    labelKey: 'nav.homeInsurance',
    label: 'Home',
    icon: Home,
  },
  {
    href: '/compare',
    labelKey: 'nav.compare',
    label: 'Compare',
    icon: BarChart3,
  },
  {
    href: '/claim-guide',
    labelKey: 'nav.claims',
    label: 'Claims',
    icon: FileText,
  },
  {
    href: '/tax-saving',
    labelKey: 'nav.taxSaving',
    label: 'Tax',
    icon: Receipt,
  },
  {
    href: '/saver',
    labelKey: 'nav.saver',
    label: 'Saver',
    icon: PiggyBank,
    highlight: true,
  },
  {
    href: '/calculators',
    labelKey: 'nav.calculators',
    label: 'Calc',
    icon: Calculator,
  },
  {
    href: '/blog',
    labelKey: 'nav.blog',
    label: 'Blog',
    icon: BookOpen,
  },
  {
    href: '#faq',
    labelKey: 'nav.faq',
    label: 'FAQ',
    icon: HelpCircle,
  },
  {
    href: '/about',
    labelKey: 'nav.about',
    label: 'About',
    icon: Users,
  },
  {
    href: 'https://instagram.com/paliwalinsure',
    labelKey: 'nav.instagram',
    label: 'Insta',
    icon: Instagram,
  },
];

/* ────────────────────────────────────────────────────────────────────────────
   SiteHeader Component — Premium Apple/Stripe-quality navbar
   Clean, minimal, with smooth animations and premium hover effects.
   Supports both light and dark mode.
   ──────────────────────────────────────────────────────────────────────────── */

/* Hydration-safe mounted check using useSyncExternalStore */
function useHasMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export default function SiteHeader() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mounted = useHasMounted();
  const pathname = usePathname();
  const { t } = useLanguage();
  const { resolvedTheme } = useSafeTheme();
  const isLight = false;
  void resolvedTheme; // v23 MIDNIGHT NEXUS: header always uses light-text variant
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body scroll lock when mobile sheet is open
  useEffect(() => {
    if (sheetOpen || mobileMenuOpen) {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }
    return () => document.body.classList.remove('scroll-locked');
  }, [sheetOpen, mobileMenuOpen]);

  // Close mobile menus on route change
  useEffect(() => {
    const timeout = setTimeout(() => {
      setSheetOpen(false);
      setMobileMenuOpen(false);
    }, 0);
    return () => clearTimeout(timeout);
  }, [pathname]);

  // Determine active link
  const isActive = useCallback(
    (href: string) => {
      if (href === '/') return pathname === '/';
      if (href.startsWith('#')) return false;
      return pathname.startsWith(href);
    },
    [pathname]
  );

  // Refs for animated underline positioning
  const navContainerRef = useRef<HTMLDivElement>(null);

  // Close mobile dropdown on outside click
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [mobileMenuOpen]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 transition-all duration-500 ease-out ${
        isLight
          ? 'nl-nav'
          : scrolled
            ? 'bg-[#0A1128]/90 backdrop-blur-md border-b border-[rgba(245, 248, 255,0.10)]'
            : 'bg-[#0A1128]/70 backdrop-blur-md border-b border-[rgba(245, 248, 255,0.08)]'
      }`}
      role="banner"
    >
      <nav
        className={`max-w-7xl mx-auto transition-all duration-500 ease-out ${
          scrolled ? 'px-4 sm:px-6 lg:px-8' : 'px-4 sm:px-6 lg:px-8'
        }`}
        aria-label="Main navigation"
      >
        <div className={`flex items-center justify-between transition-all duration-500 ease-out ${
          scrolled ? 'h-14 sm:h-16' : 'h-16 sm:h-[72px]'
        }`}>

          {/* ══ Logo — Left ════════════════════════════════════════════════════ */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              aria-label="Paliwal Secure AI – Home"
            >
              {/* Logo mark with subtle glow */}
              <div className="relative">
                <div className={`absolute inset-0 blur-lg rounded-full transition-all duration-500 ${
                  isLight
                    ? 'bg-[#1D5CFF] opacity-0 group-hover:opacity-15'
                    : 'bg-[#3D7BFF] opacity-0 group-hover:opacity-20'
                }`} />
                <div className={`relative flex items-center justify-center h-9 w-9 rounded-xl transition-all duration-300 ${
                  isLight
                    ? 'bg-[#0A1128] group-hover:bg-[#1245C7]'
                    : 'bg-white/[0.06] group-hover:bg-white/[0.10] border border-[rgba(245, 248, 255,0.10)]'
                }`}>
                  <Shield className={`h-5 w-5 transition-colors duration-300 ${
                    isLight ? 'text-[#F5F8FF]' : 'text-[#F5F8FF]'
                  }`} strokeWidth={2.2} />
                </div>
              </div>
              {/* Logo text */}
              <div className="flex flex-col">
                <span className={`font-display text-lg font-semibold tracking-[-0.02em] leading-tight transition-colors duration-300 ${
                  isLight ? 'text-[#0A1128]' : 'text-[#F5F8FF]'
                }`}>
                  Paliwal{' '}
                  <span className="text-accent-gradient">Secure</span>
                </span>
                <span className={`text-[10px] font-medium tracking-[0.08em] uppercase leading-tight transition-colors duration-300 pr-[0.08em] whitespace-nowrap ${
                  isLight ? 'text-[#A7B7D6]' : 'text-[#A7B7D6]'
                }`}>
                  Financial Intelligence
                </span>
              </div>
            </Link>
          </div>

          {/* ══ Desktop Nav Links — Center ════════════════════════════════════ */}
          <div ref={navContainerRef} className="hidden xl:flex items-center gap-0.5 relative">
            {NAV_LINKS.map((link) => {
              const LinkIcon = link.icon;
              const active = isActive(link.href);
              const isExternal = link.href.startsWith('http');

              if (isExternal) {
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
                      isLight
                        ? 'text-[#2A3A5C] hover:text-[#0A1128]'
                        : 'text-[#A7B7D6] hover:text-[#F5F8FF]'
                    }`}
                  >
                    <LinkIcon className="w-3.5 h-3.5 shrink-0 opacity-50" />
                    <span className="nl-link">{t(link.labelKey) || link.label}</span>
                  </a>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 text-[13px] rounded-lg transition-all duration-200 whitespace-nowrap ${
                    active
                      ? isLight
                        ? 'font-semibold text-[#0A1128]'
                        : 'font-semibold text-[#F5F8FF]'
                      : link.highlight
                        ? isLight
                          ? 'font-medium text-[#3B88B8] hover:text-[#0A2E8C] hover:bg-[#56CCF2]/10'
                          : 'font-medium text-[#A5D8FF] hover:text-[#F5F8FF] hover:bg-[#56CCF2]/10'
                        : isLight
                          ? 'font-medium text-[#2A3A5C] hover:text-[#0A1128] hover:bg-[#E3F0FF]/60'
                          : 'font-medium text-[#A7B7D6] hover:text-[#F5F8FF] hover:bg-white/[0.05]'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  <LinkIcon className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
                    active ? 'opacity-100' : link.highlight ? 'opacity-90' : 'opacity-50'
                  }`} />
                  <span className="nl-link">{t(link.labelKey) || link.label}</span>
                  {link.highlight && (
                    <span className={`ml-0.5 rounded-full px-1.5 py-px text-[9px] font-bold uppercase tracking-wider ${
                      isLight ? 'bg-[#56CCF2]/20 text-[#0A2E8C]' : 'bg-[#56CCF2]/20 text-[#A5D8FF]'
                    }`}>
                      New
                    </span>
                  )}
                  {/* Active animated underline — Stripe-style spring animation */}
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className={`absolute -bottom-[1px] left-2 right-2 h-[2px] rounded-full ${
                        isLight
                          ? 'bg-[#1D5CFF]'
                          : 'bg-[#3D7BFF]'
                      }`}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                        mass: 0.8,
                      }}
                    />
                  )}
                  {/* Hover highlight background */}
                  {!active && (
                    <motion.div
                      className="absolute inset-0 rounded-lg opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      style={{ pointerEvents: 'none' }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* ══ Right Side: CTAs + Toggles ════════════════════════════════════ */}
          <div className="flex items-center gap-1.5 shrink-0">

            {/* WhatsApp button — desktop — WhatsApp green premium CTA */}
            <Button
              size="sm"
              className={`hidden xl:flex items-center gap-2 h-9 px-3.5 text-[13px] font-semibold transition-all duration-300 rounded-full active:scale-[0.97] bg-[#25D366] hover:bg-[#1DA851] text-white shadow-[0_1px_2px_rgba(0, 12, 20,0.18),0_6px_16px_-8px_rgba(37,211,102,0.55)] hover:shadow-[0_2px_4px_rgba(0, 12, 20,0.2),0_10px_24px_-8px_rgba(37,211,102,0.65)]`}
              asChild
            >
              <a
                href="https://wa.me/919257877312"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="hidden 2xl:inline">WhatsApp</span>
              </a>
            </Button>

            {/* Separator — desktop */}
            <div className={`hidden xl:block h-5 w-px mx-0.5 ${
              isLight ? 'bg-[rgba(10, 17, 40,0.08)]' : 'bg-[rgba(245, 248, 255,0.10)]'
            }`} />

            {/* HinglishToggleButton — Desktop */}
            <div className="hidden sm:block">
              <HinglishToggleButton />
            </div>

            {/* ThemeToggle — Desktop (SkyToggle) */}
            <div className="hidden md:block">
              <SkyToggle />
            </div>

            {/* InsureGPT AI Button — Desktop — Sienna premium CTA */}
            <motion.button
              onClick={() => openInsureGPT()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="hidden lg:flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[13px] font-semibold transition-all duration-300 cursor-pointer bg-[#1D5CFF] hover:bg-[#0A2E8C] text-white shadow-[0_1px_3px_rgba(29, 92, 255,0.3),inset_0_1px_0_rgba(255,255,255,0.15)] hover:shadow-[0_2px_8px_rgba(29, 92, 255,0.4),inset_0_1px_0_rgba(255,255,255,0.15)]"
              aria-label="Open InsureGPT AI Chat"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>InsureGPT</span>
            </motion.button>

            {/* InsureGPT AI Button — Mobile (icon only, sienna) */}
            <motion.button
              onClick={() => openInsureGPT()}
              whileTap={{ scale: 0.92 }}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 cursor-pointer bg-[#1D5CFF] hover:bg-[#0A2E8C] text-white shadow-sm"
              aria-label="Open InsureGPT AI Chat"
            >
              <Sparkles className="w-4 h-4" />
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              className={`xl:hidden flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-200 ${
                isLight
                  ? 'text-[#2A3A5C] hover:text-[#0A1128] hover:bg-[#E3F0FF]'
                  : 'text-[#A7B7D6] hover:text-[#F5F8FF] hover:bg-white/[0.05]'
              }`}
              onClick={() => setSheetOpen(true)}
              aria-label={t('v2.header.openMenu')}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* ══ Mobile Sheet Menu — Premium slide-over ════════════════════════════ */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent
          side="right"
          className={`w-[304px] sm:max-w-sm p-0 flex flex-col ${
            isLight
              ? 'bg-[#F5F8FF] border-l border-[rgba(10, 17, 40,0.08)]'
              : 'bg-[#0A1128] border-l border-[rgba(245, 248, 255,0.10)]'
          }`}
        >
          {/* Sheet Header — Logo */}
          <SheetHeader className={`px-5 py-5 border-b ${
            isLight ? 'border-[rgba(10, 17, 40,0.08)]' : 'border-[rgba(245, 248, 255,0.10)]'
          }`}>
            <SheetTitle className="flex items-center gap-2.5">
              <div className={`flex items-center justify-center h-8 w-8 rounded-lg ${
                isLight ? 'bg-[#0A1128]' : 'bg-white/[0.06] border border-[rgba(245, 248, 255,0.10)]'
              }`}>
                <Shield className={`h-4.5 w-4.5 ${isLight ? 'text-[#F5F8FF]' : 'text-[#F5F8FF]'}`} strokeWidth={2.2} />
              </div>
              <div>
                <span className={`font-display font-semibold tracking-[-0.02em] text-base ${
                  isLight ? 'text-[#0A1128]' : 'text-[#F5F8FF]'
                }`}>
                  Paliwal{' '}
                  <span className="text-accent-gradient">Secure</span>
                </span>
                <div className={`text-[10px] font-medium tracking-[0.08em] uppercase pr-[0.08em] whitespace-nowrap ${
                  isLight ? 'text-[#A7B7D6]' : 'text-[#A7B7D6]'
                }`}>
                  Financial Intelligence
                </div>
              </div>
            </SheetTitle>
          </SheetHeader>

          {/* Nav Links — Scrollable area */}
          <div className="flex-1 py-2 px-2 overflow-y-auto scrollbar-chat">
            {NAV_LINKS.map((link, index) => {
              const LinkIcon = link.icon;
              const active = isActive(link.href);
              const isExternal = link.href.startsWith('http');

              if (isExternal) {
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <SheetClose asChild>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center w-full px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 gap-3 min-h-[44px] ${
                          isLight
                            ? 'text-[#2A3A5C] hover:text-[#0A1128] hover:bg-[#E3F0FF]/60'
                            : 'text-[#A7B7D6] hover:text-[#F5F8FF] hover:bg-white/[0.04]'
                        }`}
                      >
                        <span className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors duration-200 ${
                          isLight ? 'bg-[#E3F0FF]/60' : 'bg-white/[0.04]'
                        }`}>
                          <LinkIcon className="w-4 h-4 opacity-60" />
                        </span>
                        {t(link.labelKey) || link.label}
                      </a>
                    </SheetClose>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (index + 1) * 0.03, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SheetClose asChild>
                    <Link
                      href={link.href}
                      className={`flex items-center w-full px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 gap-3 min-h-[44px] ${
                        active
                          ? isLight
                            ? 'bg-[#E3F0FF] text-[#0A1128] font-semibold'
                            : 'bg-white/[0.06] text-[#F5F8FF] font-semibold'
                          : link.highlight
                            ? isLight
                              ? 'text-[#3B88B8] hover:text-[#0A2E8C] hover:bg-[#56CCF2]/10 font-semibold'
                              : 'text-[#A5D8FF] hover:text-[#F5F8FF] hover:bg-[#56CCF2]/10 font-semibold'
                            : isLight
                              ? 'text-[#2A3A5C] hover:text-[#0A1128] hover:bg-[#E3F0FF]/60'
                              : 'text-[#A7B7D6] hover:text-[#F5F8FF] hover:bg-white/[0.04]'
                      }`}
                      aria-current={active ? 'page' : undefined}
                    >
                      <span className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors duration-200 ${
                        active
                          ? isLight
                            ? 'bg-[#1D5CFF]/10'
                            : 'bg-[#3D7BFF]/15'
                          : isLight
                            ? 'bg-[#E3F0FF]/60'
                            : 'bg-white/[0.04]'
                      }`}>
                        <LinkIcon className={`w-4 h-4 transition-colors duration-200 ${
                          active
                            ? isLight ? 'text-[#1D5CFF]' : 'text-[#3D7BFF]'
                            : 'opacity-60'
                        }`} />
                      </span>
                      {t(link.labelKey) || link.label}
                    </Link>
                  </SheetClose>
                </motion.div>
              );
            })}

            {/* ── Divider ────────────────────────────────────────────────────── */}
            <div className={`my-2 mx-3 h-px ${
              isLight ? 'bg-[rgba(10, 17, 40,0.08)]' : 'bg-[rgba(245, 248, 255,0.10)]'
            }`} />

            {/* Extra links in mobile: InsureGPT, WhatsApp, Phone */}
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (NAV_LINKS.length + 1) * 0.03, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <SheetClose asChild>
                <button
                  onClick={() => {
                    setSheetOpen(false);
                    setTimeout(() => openInsureGPT(), 300);
                  }}
                  className={`flex items-center w-full px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 gap-3 min-h-[44px] ${
                    isLight
                      ? 'text-[#1D5CFF] hover:bg-[#E3F0FF]/60'
                      : 'text-[#3D7BFF] hover:bg-white/[0.06]'
                  }`}
                >
                  <span className={`flex items-center justify-center w-8 h-8 rounded-lg ${
                    isLight ? 'bg-[#1D5CFF]/10' : 'bg-[#3D7BFF]/15'
                  }`}>
                    <Sparkles className={`w-4 h-4 ${isLight ? 'text-[#1D5CFF]' : 'text-[#3D7BFF]'}`} />
                  </span>
                  <span className="flex-1 text-left">InsureGPT AI</span>
                </button>
              </SheetClose>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (NAV_LINKS.length + 2) * 0.03, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <SheetClose asChild>
                <a
                  href="https://wa.me/919257877312"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center w-full px-3 py-2.5 text-sm font-semibold rounded-xl text-white bg-[#25D366] hover:bg-[#1DA851] transition-all duration-200 gap-3 min-h-[44px] mt-1"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/15">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  {t('nav.chatWhatsApp')}
                </a>
              </SheetClose>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (NAV_LINKS.length + 3) * 0.03, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <SheetClose asChild>
                <a
                  href="https://wa.me/919257877312"
                  className={`flex items-center w-full px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 gap-3 min-h-[44px] ${
                    isLight
                      ? 'text-[#2A3A5C] hover:text-[#1245C7] hover:bg-[#E3F0FC]/60'
                      : 'text-[#A7B7D6] hover:text-[#F5F8FF] hover:bg-white/[0.04]'
                  }`}
                >
                  <span className={`flex items-center justify-center w-8 h-8 rounded-lg ${
                    isLight ? 'bg-[#E3F0FC]/60' : 'bg-white/[0.04]'
                  }`}>
                    <Phone className="w-4 h-4 opacity-60" />
                  </span>
                  WhatsApp
                </a>
              </SheetClose>
            </motion.div>
          </div>

          {/* ── Bottom section — Language + Theme + CTA ──────────────────────── */}
          <div className={`border-t p-5 space-y-4 ${
            isLight ? 'border-[rgba(10, 17, 40,0.08)]' : 'border-[rgba(245, 248, 255,0.10)]'
          }`}>
            {/* Language Toggle + Theme Toggle */}
            <div className="flex items-center gap-2.5">
              <Globe className={`w-4 h-4 ${isLight ? 'text-[#A7B7D6]' : 'text-[#A7B7D6]'}`} />
              <span className={`text-xs font-medium ${isLight ? 'text-[#A7B7D6]' : 'text-[#A7B7D6]'}`}>{t('insureGPT.language')}</span>
              <div className="ml-auto flex items-center gap-2">
                <HinglishToggleButton />
                <SkyToggle />
              </div>
            </div>

            {/* Get Quote CTA — Premium ink button (sienna hover) */}
            <SheetClose asChild>
              <Button
                className="w-full rounded-xl font-bold h-12 text-sm transition-all duration-300 active:scale-[0.98] bg-[#0A1128] text-[#F5F8FF] hover:bg-[#1D5CFF] shadow-[0_1px_3px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.06)] hover:shadow-[0_2px_8px_rgba(29, 92, 255,0.3),inset_0_1px_0_rgba(255,255,255,0.06)]"
                onClick={() => {
                  setSheetOpen(false);
                  setTimeout(() => {
                    const el = document.getElementById('motor-comparison');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 300);
                }}
              >
                {t('v2.header.getQuote')}
              </Button>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </motion.header>
  );
}
