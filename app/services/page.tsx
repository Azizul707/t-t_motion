import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services | T&T Motion",
  description:
    "Script, visuals, voiceover, subtitles, music and sound design in one product video.",
  openGraph: {
    title: "Services | T&T Motion",
    description:
      "Script, visuals, voiceover, subtitles, music and sound design in one product video.",
    url: `${site.SITE_URL}/services`,
    siteName: site.name,
    type: "website",
  },
};

const deliverables = [
  {
    title: "Script.",
    body: "What the video says, in simple words.",
  },
  {
    title: "Visuals.",
    body: "AI scenes made around your product.",
  },
  {
    title: "Voiceover.",
    body: "In Bangla or English. You choose.",
  },
  {
    title: "Subtitles.",
    body: "People can follow with the sound off.",
  },
  {
    title: "Music.",
    body: "Background music that fits your product.",
  },
  {
    title: "Sound design.",
    body: "Small sounds that support each scene.",
  },
] as const;

const whatYouSend = [
  "Clear photos of your product, from more than one side",
  "Product name and price",
  "Key details, such as size, material or scent",
  "Your logo, if you have one",
  "Your language choice",
] as const;

export default function ServicesPage() {
  return (
    <>
      {/* 1. Intro */}
      <section className="py-16 md:py-28">
        <div className="container-site max-w-3xl">
          <Reveal hero delay={0}>
            <h1 className="text-[36px] leading-[1.12] font-bold tracking-tight text-text md:text-[60px]">
              What we do
            </h1>
          </Reveal>
          <Reveal hero delay={0.18}>
            <p className="mt-5 text-base text-muted md:text-lg">
              We make short product ad videos for online brands.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. What is in every video */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              In every video
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-10 md:grid-cols-3 md:gap-6">
            {deliverables.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08} className="h-full">
                <div className="card-hover h-full rounded-2xl border border-border bg-surface p-6">
                  <h3 className="text-lg font-bold text-text">{item.title}</h3>
                  <p className="mt-2 text-base text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <p className="text-base font-medium text-gold">
              Format: vertical 9:16, 15 to 30 seconds.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. Products we make videos for */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site max-w-3xl">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              Products
            </h2>
            <p className="mt-4 text-base text-muted md:text-lg">
              Perfume, jewellery, shoes and more. Not sure about yours? Ask us.
            </p>
            <div className="mt-8">
              <a
                href={site.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full sm:w-auto"
              >
                Ask about your product
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. What you send us */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site max-w-3xl">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              What you send us
            </h2>
            <ul className="mt-8 space-y-3 rounded-2xl border border-border bg-surface p-6 md:p-8">
              {whatYouSend.map((item) => (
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

      {/* 5. About AI */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site max-w-3xl">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              About AI
            </h2>
            <p className="mt-4 text-base text-muted md:text-lg">
              We use AI to make the visuals. We check them against your photos.
              Please check the product shape, color and label before you post.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6. Call to action */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center md:px-12 md:py-16">
              <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
                Ready to start?
              </h2>
              <div className="mt-8">
                <a
                  href={site.messenger}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto"
                >
                  Send your product photo
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
