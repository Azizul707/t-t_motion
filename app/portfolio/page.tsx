import type { Metadata } from "next";
import { VideoCard } from "@/components/VideoCard";
import { sampleVideoExists } from "@/lib/media";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio | T&T Motion",
  description: "Sample AI ad videos for perfume, jewellery and shoes.",
  openGraph: {
    title: "Portfolio | T&T Motion",
    description: "Sample AI ad videos for perfume, jewellery and shoes.",
    url: `${site.SITE_URL}/portfolio`,
    siteName: site.name,
    type: "website",
  },
};

export default function PortfolioPage() {
  const samples = site.samples.map((sample) => ({
    ...sample,
    available: sampleVideoExists(sample.file),
  }));

  return (
    <>
      {/* 1. Intro with sample notice */}
      <section className="py-16 md:py-28">
        <div className="container-site max-w-3xl">
          <h1 className="text-[36px] leading-[1.12] font-bold tracking-tight text-text md:text-[60px]">
            Sample videos
          </h1>
          <p className="mt-5 text-base text-muted md:text-lg">
            All videos here are samples. We made them to show our style. They
            are not client work.
          </p>
        </div>
      </section>

      {/* 2. Perfume, Jewellery, Shoes */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
            {samples.map((sample) => (
              <VideoCard
                key={sample.id}
                src={sample.src}
                title={sample.title}
                available={sample.available}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Call to action */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site">
          <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center md:px-12 md:py-16">
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              Want a video like this for your product?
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
        </div>
      </section>
    </>
  );
}
