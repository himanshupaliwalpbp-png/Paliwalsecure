import type { Metadata } from 'next';
import { cities } from '@/data/cities';
import Link from 'next/link';
import { MapPin, Building2, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
  title: 'Insurance Agents in India — 100+ Cities Directory | Paliwal Secure AI',
  description:
    'Find IRDAI Registered POSP insurance agents across 100+ Indian cities. Mumbai, Delhi, Bengaluru, Chennai, Hyderabad, Pune, Kolkata, Kota, Jaipur, Lucknow & more. Free consultation by Himanshu Paliwal (IP429834).',
  keywords: [
    'insurance agent india',
    'insurance advisor near me',
    'IRDAI POSP india',
    'insurance agent directory',
    'insurance agent mumbai',
    'insurance agent delhi',
    'insurance agent bengaluru',
    'insurance agent jaipur',
    'insurance agent kota',
    'best insurance advisor india',
    'insurance consultant india',
    'Himanshu Paliwal insurance',
  ],
  alternates: {
    canonical: 'https://paliwalsecure.in/insurance-agent',
  },
  openGraph: {
    title: 'Insurance Agents in India — 100+ Cities | Paliwal Secure AI',
    description: 'Find IRDAI Registered POSP insurance agents across 100+ Indian cities. Free consultation.',
    url: 'https://paliwalsecure.in/insurance-agent',
    type: 'website',
  },
};

export default function InsuranceAgentDirectory() {
  // Group cities by tier
  const metros = cities.filter((c) => c.tier === 'metro');
  const tier2 = cities.filter((c) => c.tier === 'tier2');
  const tier3 = cities.filter((c) => c.tier === 'tier3');

  return (
    <main className="min-h-screen bg-[#F5F4ED] dark:bg-[#0C1712]">
      {/* Hero */}
      <section className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="nl-eyebrow nl-eyebrow-center dark:text-[#E8C97E]! mb-6 nl-rise nl-rise-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            100+ Cities · IRDAI POSP IP429834
          </div>

          <h1 className="nl-h2 dark:text-[#F5F4ED]! mb-6 nl-rise nl-rise-2">
            Insurance Agents in{' '}
            <span className="bg-gradient-to-r from-[#0C6B4F] via-[#0F8A62] to-[#C98A1C] bg-clip-text text-transparent dark:from-[#6FEFC9] dark:via-[#4FD8A8] dark:to-[#E8C872]">100+ Indian Cities</span>
          </h1>
          <p className="nl-sub dark:text-[#9DB4A8]! mx-auto mb-8 nl-rise nl-rise-3">
            Find trusted IRDAI Registered POSP insurance advisor in your city.
            Compare 51+ insurers · Get free consultation · Lifetime claim support.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="nl-chip dark:bg-[#12201A]! dark:text-[#9DB4A8]! dark:border-[rgba(232,200,114,0.18)]!">
              🏙️ {metros.length} Metro cities
            </div>
            <div className="nl-chip dark:bg-[#12201A]! dark:text-[#9DB4A8]! dark:border-[rgba(232,200,114,0.18)]!">
              🏘️ {tier2.length} Tier-2 cities
            </div>
            <div className="nl-chip dark:bg-[#12201A]! dark:text-[#9DB4A8]! dark:border-[rgba(232,200,114,0.18)]!">
              🌾 {tier3.length} Tier-3 cities
            </div>
          </div>
        </div>
      </section>

      {/* City Directory */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Metro Cities */}
          <div>
            <h2 className="text-2xl font-bold text-[#0C1712] dark:text-[#F5F4ED] mb-4 flex items-center gap-2">
              <Building2 className="w-6 h-6 text-[#0C6B4F] dark:text-[#E8C872]" />
              Metro Cities
              <Badge variant="secondary" className="text-xs">{metros.length}</Badge>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {metros.map((city) => (
                <Link
                  key={city.slug}
                  href={`/insurance-agent/${city.slug}`}
                  className="group glass-card p-4 hover:scale-[1.03] transition-transform"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm text-[#0C1712] dark:text-[#F5F4ED]">{city.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0C6B4F] dark:text-[#E8C872] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-xs text-[#3A463F] dark:text-[#9DB4A8]">{city.state}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Tier-2 Cities */}
          <div>
            <h2 className="text-2xl font-bold text-[#0C1712] dark:text-[#F5F4ED] mb-4 flex items-center gap-2">
              <Building2 className="w-6 h-6 text-[#2D6A4F] dark:text-[#6EE7B7]" />
              Tier-2 Cities
              <Badge variant="secondary" className="text-xs">{tier2.length}</Badge>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {tier2.map((city) => (
                <Link
                  key={city.slug}
                  href={`/insurance-agent/${city.slug}`}
                  className="group glass-card p-4 hover:scale-[1.03] transition-transform"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm text-[#0C1712] dark:text-[#F5F4ED]">{city.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#6EE7B7] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-xs text-[#3A463F] dark:text-[#9DB4A8]">{city.state}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Tier-3 Cities */}
          <div>
            <h2 className="text-2xl font-bold text-[#0C1712] dark:text-[#F5F4ED] mb-4 flex items-center gap-2">
              <Building2 className="w-6 h-6 text-[#B8860B] dark:text-[#E8C872]" />
              Tier-3 Cities
              <Badge variant="secondary" className="text-xs">{tier3.length}</Badge>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {tier3.map((city) => (
                <Link
                  key={city.slug}
                  href={`/insurance-agent/${city.slug}`}
                  className="group glass-card p-4 hover:scale-[1.03] transition-transform"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm text-[#0C1712] dark:text-[#F5F4ED]">{city.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B8860B] dark:text-[#E8C872] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-xs text-[#3A463F] dark:text-[#9DB4A8]">{city.state}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-3xl mx-auto text-center glass-card p-8">
          <h2 className="text-2xl font-bold text-[#0C1712] dark:text-[#F5F4ED] mb-3">
            Can't find your city?
          </h2>
          <p className="text-sm text-[#3A463F] dark:text-[#9DB4A8] mb-6">
            We serve all Indian cities — even if your city isn't listed, contact us for free consultation.
            Online consultation available pan-India via WhatsApp + InsureGPT AI.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/919257877312?text=Hi%20Himanshu%2C%20I%20need%20insurance%20consultation%20for%20my%20city"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#235541] text-white text-sm font-semibold"
            >
              WhatsApp Now
            </a>
            <Link
              href="/insuregpt"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0C6B4F] text-[#0C6B4F] dark:text-[#E8C872] hover:bg-[#E0F1E8] dark:hover:bg-[rgba(12,107,79,0.10)] text-sm font-semibold"
            >
              Ask InsureGPT
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
