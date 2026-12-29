import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | T&T Motion",
  description: "Message T&T Motion on Messenger.",
  openGraph: {
    title: "Contact | T&T Motion",
    description: "Message T&T Motion on Messenger.",
    url: `${site.SITE_URL}/contact`,
    siteName: site.name,
    type: "website",
  },
};

const checklist = [
  "What you sell",
  "How many videos you want",
  "Your Facebook page or website",
  "A photo of your product",
] as const;

export default function ContactPage() {
  return (
    <>
      {/* 1. Messenger button */}
      <section className="py-16 md:py-28">
        <div className="container-site max-w-3xl">
          <Reveal hero delay={0}>
            <h1 className="text-[36px] leading-[1.12] font-bold tracking-tight text-text md:text-[60px]">
              Message us
            </h1>
          </Reveal>
          <Reveal hero delay={0.18}>
            <p className="mt-5 text-base text-muted md:text-lg">
              The fastest way to reach us is Messenger.
            </p>
          </Reveal>
          <Reveal hero delay={0.36}>
            <div className="mt-8">
              <a
                href={site.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                Open Messenger
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Contact form (Google Sheet backend) */}
      <section
        id="send-message"
        className="scroll-mt-20 border-t border-border/60 py-16 md:py-28"
      >
        <div className="container-site max-w-3xl">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              Send a message
            </h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. What to write in your message */}
      <section className="border-t border-border/60 py-16 md:py-28">
        <div className="container-site max-w-3xl">
          <Reveal>
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-tight text-text md:text-[40px]">
              In your message, tell us
            </h2>
            <ol className="mt-8 space-y-4 rounded-2xl border border-border bg-surface p-6 md:p-8">
              {checklist.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-center gap-4 text-base text-text"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-bg text-sm font-bold text-gold">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>

            {/* 4. Facebook page link */}
            <div className="mt-10">
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full sm:w-auto"
              >
                Visit our Facebook page
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
