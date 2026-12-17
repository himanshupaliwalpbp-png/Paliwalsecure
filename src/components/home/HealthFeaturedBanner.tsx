'use client';

/**
 * HealthFeaturedBanner — Featured Health Insurance banner on homepage.
 * Shows the health insurance image with a CTA to explore health plans.
 */
import Link from 'next/link';
import { ArrowRight, Shield } from 'lucide-react';

export default function HealthFeaturedBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F5F8FF] dark:bg-[#0A1128] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[rgba(56, 189, 248,0.35)] dark:border-[rgba(159, 213, 255,0.25)] order-first lg:order-last nl-rise nl-rise-2">
            <picture>
              <source srcSet="/images/health-homepage.webp" type="image/webp" />
              <img
                src="/images/health-homepage.jpg"
                alt="Health Insurance — Paliwal Secure AI offers comprehensive family health coverage with cashless treatment, family floater plans, and pre-existing disease coverage across 51+ IRDAI insurers"
                className="w-full h-auto block"
                loading="lazy"
                width={1344}
                height={768}
              />
            </picture>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-5">
            <div className="nl-eyebrow dark:text-[#A5D8FF]! w-fit nl-rise nl-rise-1">
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span>Health Insurance</span>
            </div>

            <h2 className="nl-h2 dark:text-[#F5F8FF]! nl-rise nl-rise-2">
              Apne parivaar ki health ki{' '}
              <span className="bg-gradient-to-r from-[#1D5CFF] via-[#1F7AE8] to-[#38BDF8] bg-clip-text text-transparent dark:from-[#7DD3FC] dark:via-[#4FC3E8] dark:to-[#9FD5FF]">raksha karein</span>
            </h2>

            <p className="nl-sub dark:text-[#9FB3D1]! max-w-lg nl-rise nl-rise-3">
              Cashless treatment, family floater, critical illness cover — 51+ insurers se best
              health plan chunein. Premium starting ₹499/month. Pre-existing disease cover bhi
              available.
            </p>

            <div className="flex flex-wrap gap-3 items-center nl-rise nl-rise-4">
              <Link
                href="/health-insurance"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2451B8] text-white font-semibold text-sm hover:bg-[#1245C7] transition-colors"
              >
                Explore Health Plans
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-sm text-[#5A6B85]">
                Starting ₹499/mo · Cashless at 10,000+ hospitals
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
