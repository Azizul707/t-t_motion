import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { VideoCard } from "@/components/VideoCard";
import { sampleVideoExists } from "@/lib/media";
import { site } from "@/lib/site";

const problems = [
  {
    title: "Shoots cost a lot.",
    body: "You pay for a camera, a place and people.",
  },
  {
    title: "Shoots take time.",
    body: "One video can take many days.",
  },
  {
    title: "People scroll past.",
    body: "Simple posts are easy to miss. Orders stay low.",
  },
] as const;

const singleVideoPrice = site.prices[0].price;

const whyUsItems = [
  {
    title: "Moving product scenes, not text slides.",
    body: "Your product looks like the star.",
  },
  {
    title: "Your product is checked.",
    body: "We compare frames with your photos.",
  },
  {
    title: "A hook in the first 3 seconds.",
    body: "It gives people a reason to stay.",
  },
  {
    title: "A question caption.",
    body: "It invites comments.",
  },
  {
    title: "Honest samples.",
    body: "Sample work is marked SAMPLE.",
  },
  {
    title: "A fair price.",
    body: `Full video from ${singleVideoPrice}.`,
  },
] as const;

const compareRows = [
  {
    label: "Price for one video",
    cheap: "Around 450-1,000 Tk",
    agency: "From around 35,000 Tk",
    tt: singleVideoPrice,
  },
  {
    label: "What you get",
    cheap: "Often text slides",
    agency: "Depends on the package",
    tt: "Moving product scenes, voiceover, subtitles, music, sound design",
  },
  {
    label: "Product accuracy",
    cheap: "AI may change your product",
    agency: "Ask them",
    tt: "Checked against your photos",
  },
  {
    label: "Best for",
    cheap: "Very small budget",
    agency: "Large campaigns and real shoots",
    tt: "Online brands that want regular ads",
  },
] as const;

const compareMobileCards = [
  {
    id: "tt",
    name: "T&T Motion",
    highlight: true,
    values: compareRows.map((row) => ({ label: row.label, value: row.tt })),
  },
  {
    id: "cheap",
    name: "Cheap AI video seller",
    highlight: false,
    values: compareRows.map((row) => ({ label: row.label, value: row.cheap })),
  },
  {
    id: "agency",
    name: "Big agency",
    highlight: false,
    values: compareRows.map((row) => ({ label: row.label, value: row.agency })),
  },
] as const;

const mathRows = [
  { profit: `Profit ${singleVideoPrice} per sale:`, result: "1 extra sale" },
  { profit: "Profit 750 Tk per sale:", result: "2 extra sales" },
  { profit: "Profit 500 Tk per sale:", result: "3 extra sales" },
  { profit: "Profit 300 Tk per sale:", result: "5 extra sales" },
] as const;

const steps = [
  {
    num: "1",
    title: "Send your product.",
    body: "Message us with clear photos and details.",
  },
  {
    num: "2",
    title: "Pay 50% advance.",
    body: "Then we start work.",
  },
  {
    num: "3",
    title: "Get your video.",
    body: "Check it, ask for changes, and post it.",
  },
] as const;

export default function HomePage() {
  const heroSample = site.samples[0];
  const samples = site.samples.map((sample) => ({
    ...sample,
    available: sampleVideoExists(sample.file),
  }));
  const heroAvailable = sampleVideoExists(heroSample.file);

  return (
    <>
      {/* 1. Hero */}
      <section className="py-16 md:py-28">
        <div className="container-site grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-12">
          <div className="max-w-xl">
            <Reveal hero delay={0}>
              <h1 className="text-[36px] leading-[1.12] font-bold tracking-tight text-text md:text-[60px]">
                Product ad videos{" "}
                <span className="text-gold-gradient">without a shoot</span>
              </h1>
            </Reveal>
            <Reveal hero delay={0.18}>
              <p className="mt-5 text-base leading-[1.6] text-muted md:text-lg">
                We make AI ad videos for online brands. You send product photos.
                We send a video ready to post.
              </p>
            </Reveal>
            <Reveal hero delay={0.36}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={site.messenger}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary btn-shine w-full sm:w-auto"
                >
                  Message us
                </a>
                <Link
                  href="/portfolio"
                  prefetch={false}
                  className="btn-secondary w-full sm:w-auto"
                >
                  See samples
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal
            hero
            delay={0.48}
            className="mx-auto w-full max-w-[300px] md:mr-0 md:ml-auto md:max-w-[320px]"
          >
            <VideoCard
              src={heroSample.src}
              title={heroSample.title}
              available={heroAvailable}
              hero
              showTitle={false}
            />
          </Reveal>
        </div>
      </section>

      {/* 2. Problem */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              Sound familiar?
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-3 md:gap-6">
            {problems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08} className="h-full">
                <div className="card-hover h-full rounded-2xl border border-border bg-surface p-6">
                  <h3 className="text-lg font-bold text-text">{item.title}</h3>
                  <p className="mt-2 text-base text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why us */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              Why buy from T&amp;T Motion
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 md:gap-6">
            {whyUsItems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08} className="h-full">
                <div className="card-hover h-full rounded-2xl border border-border bg-surface p-6">
                  <h3 className="text-lg font-bold text-text">{item.title}</h3>
                  <p className="mt-2 text-base text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal
              delay={whyUsItems.length * 0.08}
              className="sm:col-span-2 lg:col-span-3"
            >
              <div className="card-hover rounded-2xl border border-gold/40 bg-surface px-6 py-5 sm:text-center">
                <p className="text-base font-semibold text-gold md:text-lg">
                  Open to brands in any country.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Samples */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              Sample videos
            </h2>
            <p className="mt-3 max-w-2xl text-base text-muted md:text-lg">
              These are samples we made to show our work. They are not client
              work.
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-8 md:mt-10 md:grid-cols-3 md:gap-6">
            {samples.map((sample, idx) => (
              <Reveal key={sample.id} delay={idx * 0.08}>
                <VideoCard
                  src={sample.src}
                  title={sample.title}
                  available={sample.available}
                />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <Link
              href="/portfolio"
              prefetch={false}
              className="btn-secondary w-full sm:w-auto"
            >
              View portfolio
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 5. Compare */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              Compare your options
            </h2>
          </Reveal>

          {/* Mobile: 3 stacked cards, T&T Motion first with gold border */}
          <div className="mt-8 space-y-4 md:hidden">
            {compareMobileCards.map((card, idx) => (
              <Reveal key={card.id} delay={idx * 0.08}>
                <div
                  className={`card-hover rounded-2xl border bg-surface p-5 ${
                    card.highlight ? "border-gold" : "border-border"
                  }`}
                >
                  <h3
                    className={`text-lg font-bold ${
                      card.highlight ? "text-gold" : "text-text"
                    }`}
                  >
                    {card.name}
                  </h3>
                  <dl className="mt-4 divide-y divide-border/80">
                    {card.values.map((row) => (
                      <div key={row.label} className="py-3 first:pt-0 last:pb-0">
                        <dt className="text-sm text-muted">{row.label}</dt>
                        <dd
                          className={`mt-1 text-base ${
                            card.highlight && row.label === "Price for one video"
                              ? "font-bold text-gold"
                              : "font-medium text-text"
                          }`}
                        >
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Desktop: comparison table */}
          <Reveal className="mt-10 hidden md:block">
            <div className="rounded-2xl bg-surface">
              <table className="w-full border-separate border-spacing-0 text-left">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-[22%] rounded-tl-2xl border-t border-b border-l border-border px-6 py-5 text-sm font-semibold text-muted"
                    >
                      <span className="sr-only">Option</span>
                    </th>
                    <th
                      scope="col"
                      className="w-[24%] border-t border-b border-border px-6 py-5 text-base font-bold text-text"
                    >
                      Cheap AI video seller
                    </th>
                    <th
                      scope="col"
                      className="w-[24%] border-t border-b border-border px-6 py-5 text-base font-bold text-text"
                    >
                      Big agency
                    </th>
                    <th
                      scope="col"
                      className="w-[30%] rounded-tr-2xl border-t border-r border-b border-l border-t-gold border-r-gold border-l-gold border-b-gold/40 bg-gold/[0.06] px-6 py-5 text-base font-bold text-gold"
                    >
                      T&amp;T Motion
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row, idx) => {
                    const isLast = idx === compareRows.length - 1;
                    const rowBorder = isLast
                      ? "border-b border-border"
                      : "border-b border-border/80";
                    return (
                      <tr key={row.label}>
                        <th
                          scope="row"
                          className={`border-l border-border px-6 py-5 align-top text-sm font-semibold text-muted ${rowBorder} ${
                            isLast ? "rounded-bl-2xl" : ""
                          }`}
                        >
                          {row.label}
                        </th>
                        <td
                          className={`px-6 py-5 align-top text-base text-muted ${rowBorder}`}
                        >
                          {row.cheap}
                        </td>
                        <td
                          className={`px-6 py-5 align-top text-base text-muted ${rowBorder}`}
                        >
                          {row.agency}
                        </td>
                        <td
                          className={`border-r border-l border-r-gold border-l-gold bg-gold/[0.06] px-6 py-5 align-top text-base ${
                            isLast
                              ? "rounded-br-2xl border-b border-b-gold"
                              : "border-b border-b-gold/25"
                          } ${
                            row.label === "Price for one video"
                              ? "font-bold text-gold"
                              : "font-medium text-text"
                          }`}
                        >
                          {row.tt}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="mt-5">
            <p className="text-sm leading-[1.6] text-muted">
              Other prices are our estimate, December 2026. Services differ by
              seller. Ask before you buy.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6. Simple math */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              Simple math
            </h2>
            <p className="mt-3 max-w-2xl text-base text-muted md:text-lg">
              Video price ÷ your profit on one sale = sales needed to cover the
              video.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-8 max-w-2xl md:mt-10">
            <div className="rounded-2xl border border-border bg-surface p-6 md:p-8">
              <p className="text-base font-bold text-text md:text-lg">
                For one {singleVideoPrice} video:
              </p>
              <ul className="mt-4 divide-y divide-border/80">
                {mathRows.map((row) => (
                  <li
                    key={row.profit}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="text-base text-muted">{row.profit}</span>
                    <span className="text-base font-bold tabular-nums text-gold sm:text-lg">
                      {row.result}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="mt-5">
            <p className="text-sm leading-[1.6] text-muted">
              This is an example, not a promise. Ad spend is not included.
            </p>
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
          </Reveal>
        </div>
      </section>

      {/* 7. How it works */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              How it works
            </h2>
          </Reveal>
          <ol className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-3 md:gap-6">
            {steps.map((step, idx) => (
              <li key={step.num}>
                <Reveal delay={idx * 0.08} className="h-full">
                  <div className="card-hover h-full rounded-2xl border border-border bg-surface p-6">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-bg text-sm font-bold text-gold">
                      {step.num}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-text">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-base text-muted">{step.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Price summary */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              Simple pricing
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-3 md:gap-6">
            {site.prices.map((plan, idx) => (
              <Reveal key={plan.id} delay={idx * 0.08} className="h-full">
                <div className="card-hover h-full rounded-2xl border border-border bg-surface p-6">
                  <p className="text-base font-medium text-muted">
                    {plan.summaryLabel}
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-gold">
                    {plan.price}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <Link
              href="/pricing"
              prefetch={false}
              className="btn-secondary w-full sm:w-auto"
            >
              See pricing
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 9. Final call */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center md:px-12 md:py-16">
              <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
                Show us your product
              </h2>
              <p className="mt-3 text-base text-muted md:text-lg">
                Send one photo. Tell us what you sell.
              </p>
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
