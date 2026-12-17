'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Shield, MessageCircle, Gauge } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';

/* ── Component ──────────────────────────────────────────────────── */
export default function HomeCTASection() {
  const { language } = useLanguage();
  const isHindi = language === 'hi';
  const isEnglish = language === 'en';

  const heading = isHindi ? 'अपना भविष्य' : isEnglish ? 'Ready to Secure' : 'Apna future';
  const headingAccent = isHindi ? 'सुरक्षित करने के लिए तैयार?' : isEnglish ? 'Your Future?' : 'secure karne ke liye ready?';
  const subtitle = isHindi
    ? 'हज़ारों भारतीय परिवारों से जुड़ें जो Paliwal Secure पर अपनी वित्तीय सुरक्षा के लिए भरोसा करते हैं। आज ही अपना मुफ्त सुरक्षा स्कोर पाएं।'
    : isEnglish
      ? 'Join thousands of Indian families who trust Paliwal Secure for their financial protection. Get your free Protection Score today.'
      : 'Hazaaron Indian parivaron se judein jo Paliwal Secure par apni financial protection ke liye bharosa karte hain. Aaj hi free Protection Score paayein.';

  const cta1Text = isHindi ? 'सुरक्षा स्कोर पाएं' : isEnglish ? 'Get Protection Score' : 'Protection Score paayein';
  const cta2Text = isHindi ? 'WhatsApp करें' : isEnglish ? 'WhatsApp Us' : 'WhatsApp karein';

  const liveBadge = isHindi ? 'लाइव: आज परिवार सुरक्षित' : isEnglish ? 'Live · families protected today' : 'Live · aaj parivaar secure';

  const trustIndicators = [
    { en: 'Free Analysis', hi: 'मुफ्त विश्लेषण', hg: 'Free Analysis' },
    { en: 'No Obligation', hi: 'कोई बाध्यता नहीं', hg: 'Koi Badhata Nahi' },
    { en: 'Expert Support', hi: 'विशेषज्ञ सहायता', hg: 'Expert Support' },
    { en: '100% Confidential', hi: '100% गोपनीय', hg: '100% Gopaniya' },
  ];

  return (
    <section className="section-premium nl-dark relative bg-[#0A1128] text-[#F5F8FF] overflow-hidden">
      {/* Premium layered background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Single subtle sienna glow — top center */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#1D5CFF]/[0.18] rounded-full blur-[150px]" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(245, 248, 255,0.35) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Top gradient edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(245, 248, 255,0.08)] to-transparent" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* SAFFRON DAWN v19 — dark aurora glass panel */}
          <div className="nl-glass relative overflow-hidden px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16 text-center">
            <div className="nl-aurora" aria-hidden="true">
              <div className="nl-aurora-orb3" />
            </div>

            <div className="relative z-10">
          {/* Live trust indicator — v19 ticker with ping dot */}
          <motion.div
            className="inline-flex mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05, duration: 0.5 }}
          >
            <span className="nl-ticker">
              <span className="nl-ticker-dot" />
              {liveBadge}
            </span>
          </motion.div>

          {/* Icon */}
          <motion.div
            className="inline-flex p-4 bg-white/[0.06] backdrop-blur-sm rounded-2xl border border-[rgba(56, 189, 248,0.30)] mb-8"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <Shield className="h-10 w-10 text-[#F5F8FF]" strokeWidth={1.8} />
          </motion.div>

          {/* Headline — v19 display serif */}
          <h2 className="nl-h2 text-[#F5F8FF]! mb-6">
            {heading}{' '}
            <span className="text-accent-gradient">{headingAccent}</span>
          </h2>

          <p className="text-lead-premium text-[#5A6B85] mb-12 max-w-2xl mx-auto">
            {subtitle}
          </p>

          {/* CTAs — v19 magnetic buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                const el = document.getElementById('advisor-form');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="nl-cta group"
            >
              <Shield className="h-4 w-4" />
              {cta1Text}
              <ArrowUpRight className="h-4 w-4 nl-cta-arrow" />
            </button>
            <a
              href="https://wa.me/919257877312"
              target="_blank"
              rel="noopener noreferrer"
              className="nl-cta nl-cta-wa"
            >
              <MessageCircle className="h-4 w-4" />
              {cta2Text}
            </a>
            <Link href="/protection-score" className="nl-cta nl-cta-ghost group">
              <Gauge className="h-4 w-4" />
              Free Protection Score™
              <ArrowUpRight className="h-4 w-4 nl-cta-arrow" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-16 pt-10 border-t border-[rgba(56, 189, 248,0.25)]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
              {trustIndicators.map((indicator, index) => (
                <div key={index} className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_6px_rgba(56, 189, 248,0.45)]" />
                  <span className="text-sm text-[#F5F8FF]/70 font-body tracking-[-0.01em]">
                    {isHindi ? indicator.hi : isEnglish ? indicator.en : indicator.hg}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient edge */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(245, 248, 255,0.08)] to-transparent" />
    </section>
  );
}
