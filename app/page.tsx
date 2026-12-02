import Link from "next/link";
import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SocialCTA from "./components/SocialCTA";
import Footer from "./components/Footer";
import { FEATURED_ORGS, GIVEBUTTER_URL, SCHOLARSHIP_SUMMARY } from "./constants";

const SUPPORTED = [
  ...FEATURED_ORGS.slice(0, 2).map((org) => ({ eyebrow: null, ...org })),
  {
    eyebrow: "Memorial Scholarship",
    name: "Timothy J. Chant Memorial Scholarship",
    description: SCHOLARSHIP_SUMMARY,
    image: null,
  },
];

const ArrowIcon = ({ className }: { className: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />

        {/* What Galavant supports */}
        <section className="bg-white px-6 py-16 sm:py-24">
          <div className="max-w-5xl mx-auto">
            <p className="text-[#2563eb] text-xs font-bold tracking-[0.4em] uppercase mb-4 text-center">
              Featured
            </p>
            <h2 className="text-zinc-900 text-3xl sm:text-4xl font-black leading-tight mb-10 sm:mb-12 text-center">
              Supported Programs & Organizations
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {SUPPORTED.map((item) => (
                <Link
                  key={item.name}
                  href="/impact"
                  className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-300"
                >
                  {item.image && (
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-zinc-100">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-cover object-center"
                      />
                    </div>
                  )}
                  {item.eyebrow && (
                    <p className="text-[#dc2626] text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
                      {item.eyebrow}
                    </p>
                  )}
                  <h3 className="text-zinc-900 text-xl font-black mb-3">{item.name}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{item.description}</p>
                  <div className="mt-auto pt-5 flex items-center gap-2 text-zinc-400 text-xs font-bold tracking-wide uppercase group-hover:text-zinc-700 transition-colors">
                    Learn more
                    <ArrowIcon className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Mission + Impact links */}
            <div className="mt-12 sm:mt-14 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10">
              <Link
                href="/mission"
                className="inline-flex items-center gap-2 text-[#2563eb] font-bold text-base sm:text-lg tracking-wide hover:gap-4 transition-all duration-200 border-b-2 border-[#2563eb] pb-1"
              >
                Read Timmy&apos;s story
                <ArrowIcon className="w-5 h-5" />
              </Link>
              <Link
                href="/impact"
                className="inline-flex items-center gap-2 text-[#dc2626] font-bold text-base sm:text-lg tracking-wide hover:gap-4 transition-all duration-200 border-b-2 border-[#dc2626] pb-1"
              >
                Check out Galavant&apos;s impact!
                <ArrowIcon className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Field Correspondents callout */}
        <section className="bg-zinc-50 border-y border-zinc-100 px-6 py-14 sm:py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-zinc-900 text-2xl sm:text-3xl font-black leading-tight mb-4">
              Field Correspondents
            </h2>
            <p className="text-zinc-600 text-base sm:text-lg leading-relaxed mb-8">
              Field Correspondents are supporters who give $50 or more each
              year through a recurring donation.
            </p>
            <div className="flex flex-col items-center gap-4">
              <a
                href={GIVEBUTTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-[#dc2626] hover:bg-[#b91c1c] text-white text-sm font-bold tracking-wide uppercase px-8 py-4 transition-colors"
              >
                Become a Field Correspondent
              </a>
              <Link
                href="/impact"
                className="text-zinc-500 text-sm hover:text-zinc-800 underline underline-offset-4 decoration-zinc-300 transition-colors"
              >
                See our Field Correspondents
              </Link>
            </div>
          </div>
        </section>

        <SocialCTA />
      </main>
      <Footer />
    </div>
  );
}
