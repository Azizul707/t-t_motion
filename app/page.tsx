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

const solutionItems = [
  {
    label: "Script",
    icon: (
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8M8 17h5" />
    ),
  },
  {
    label: "Visuals",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m10 9 5 3-5 3V9Z" />
      </>
    ),
  },
  {
    label: "Voiceover",
    icon: (
      <>
        <rect x="9" y="2" width="6" height="12" rx="3" />
        <path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8" />
      </>
    ),
  },
  {
    label: "Subtitles",
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M6 12h4m4 0h4M6 16h8m4 0h0" />
      </>
    ),
  },
  {
    label: "Music",
    icon: (
      <>
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </>
    ),
  },
  {
    label: "Sound design",
    icon: <path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4" />,
  },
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

      {/* 3. Solution */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              We make the whole video
            </h2>
            <p className="mt-3 text-base text-muted md:text-lg">
              You do not need an editor or a studio.
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:mt-10 md:gap-6">
            {solutionItems.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.08} className="h-full">
                <div className="card-hover flex h-full flex-col gap-3 rounded-2xl border border-border bg-surface p-5 md:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg text-gold">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </svg>
                  </span>
                  <p className="text-base font-semibold text-text">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            ))}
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

      {/* 5. How it works */}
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

      {/* 6. Price summary */}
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

      {/* 7. Final call */}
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
