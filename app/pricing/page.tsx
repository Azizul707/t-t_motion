import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { PriceCard } from "@/components/PriceCard";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing | T&T Motion",
  description:
    "1 video 1,500 Tk. 3 videos 3,500 Tk. 10 videos a month 10,000 Tk.",
  openGraph: {
    title: "Pricing | T&T Motion",
    description:
      "1 video 1,500 Tk. 3 videos 3,500 Tk. 10 videos a month 10,000 Tk.",
    url: `${site.SITE_URL}/pricing`,
    siteName: site.name,
    type: "website",
  },
};

const pricingTiers = [
  {
    id: "one",
    name: "Starter Reels Ad",
    price: "1,200 Tk",
    priceSuffix: "/ video",
    subPrice: "4-Video Pack: 4,000 Tk (1,000 Tk/video)",
    note: "Best for quick product tests and regular posting.",
    features: [
      "15–20 sec scroll-stopping Reels ad",
      "Hook + product showcase + offer/CTA",
      "Short script, voiceover (or bold text), music & subtitles",
      "9:16 format · 48-hr delivery · 1 revision",
    ],
    cta: "Order Starter Ad",
    highlight: false,
  },
  {
    id: "three",
    name: "Full Commercial Ad",
    badge: "MOST POPULAR",
    price: "1,800 Tk",
    priceSuffix: "/ video",
    subPrice: "3-Video Pack: 4,800 Tk · Monthly (4): 6,000 Tk",
    note: "Built for Meta ads to clearly explain benefits and drive sales.",
    features: [
      "25–30 sec full scripted commercial",
      "Hook + 2–3 key benefits + trust points + strong CTA",
      "Pro Bangla/English voiceover, custom SFX & subtitles",
      "Clean brand end-card · 48–72 hr delivery · 2 revisions",
    ],
    cta: "Book Commercial Ad",
    highlight: true,
  },
  {
    id: "monthly",
    name: "Brand Hero Film",
    price: "3,000 Tk",
    priceSuffix: "/ video",
    subPrice: "Collection Launch Pack (3 Films): 7,500 Tk",
    note: "For high-ticket, bridal, and flagship product launches.",
    features: [
      "30–45 sec custom brand story & multi-angle details",
      "Premium Bangla/English voiceover & custom soundscape",
      "Logo & color-matched signature end-card",
      "Dual format (9:16 + 4:5) · 3–4 day delivery · 2 revisions",
    ],
    cta: "Start Hero Film",
    highlight: false,
  },
] as const;

const terms = [
  "Pay 50% in advance. We confirm when the rest is due before we start.",
  "1 video takes 3 days after we get your advance and photos.",
  "For 3 videos or monthly, we agree on dates before we start.",
  "Each video has 2 revisions.",
  "A revision is a change to the same idea. A new idea is new work.",
] as const;

const faqItems = [
  {
    question: "Do I need to do a shoot?",
    answer: "No. Clear product photos are enough to start.",
  },
  {
    question: "Which language is the voiceover?",
    answer: "Bangla or English.",
  },
  {
    question: "What size is the video?",
    answer: "Vertical 9:16, for Reels and Stories.",
  },
  {
    question: "Do you promise sales?",
    answer:
      "No. We make the video. Sales also depend on your product, price and marketing.",
  },
  {
    question: "Do you run ads or manage my page?",
    answer: "These prices cover video making only.",
  },
] as const;

export default function PricingPage() {
  return (
    <>
      {/* 1. Three price cards */}
      <section className="py-16 md:py-28">
        <div className="container-site">
          <div className="max-w-3xl">
            <Reveal hero delay={0}>
              <h1 className="text-[36px] leading-[1.12] font-bold tracking-tight text-text md:text-[60px]">
                Pricing
              </h1>
            </Reveal>
            <Reveal hero delay={0.18}>
              <p className="mt-5 text-base text-muted md:text-lg">
                Clear, transparent packages for every stage of your brand. 50%
                advance to book your slot.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:mt-12 lg:grid-cols-3 lg:gap-6">
            {pricingTiers.map((plan, idx) => (
              <Reveal key={plan.id} delay={idx * 0.08} className="h-full">
                <PriceCard
                  id={plan.id}
                  name={plan.name}
                  price={plan.price}
                  priceSuffix={plan.priceSuffix}
                  subPrice={plan.subPrice}
                  note={plan.note}
                  features={plan.features}
                  badge={"badge" in plan ? plan.badge : undefined}
                  cta={plan.cta}
                  highlight={plan.highlight}
                />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <p className="text-base text-muted">
              No physical shoot required — crafted directly from your product
              photos. Watermarked preview before final payment.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. Payment, delivery and revisions */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site max-w-3xl">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              Payment, delivery and revisions
            </h2>
            <ul className="mt-8 space-y-3 rounded-2xl border border-border bg-surface p-6 md:p-8">
              {terms.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base text-text"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 3. FAQ */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site max-w-3xl">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              FAQ
            </h2>
            <div className="mt-8">
              <Faq items={faqItems} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Call to action */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center md:px-12 md:py-16">
              <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
                Have a question?
              </h2>
              <div className="mt-8">
                <a
                  href={site.messenger}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto"
                >
                  Message us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
