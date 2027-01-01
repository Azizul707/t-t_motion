import Link from "next/link";

interface PriceCardProps {
  id: string;
  name: string;
  price: string;
  priceSuffix?: string;
  subPrice?: string;
  note: string;
  features?: readonly string[];
  badge?: string;
  cta: string;
  highlight?: boolean;
}

export function PriceCard({
  id,
  name,
  price,
  priceSuffix,
  subPrice,
  note,
  features,
  badge,
  cta,
  highlight = false,
}: PriceCardProps) {
  return (
    <div
      className={`card-hover relative flex h-full flex-col rounded-2xl border bg-surface p-6 md:p-7 ${
        highlight ? "border-gold/60" : "border-border"
      }`}
    >
      {badge && (
        <span className="absolute -top-3 left-6 inline-flex items-center rounded-full border border-gold/60 bg-bg px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-gold uppercase">
          {badge}
        </span>
      )}

      <h2 className="text-xl font-bold text-text">{name}</h2>

      <p className="mt-3 flex flex-wrap items-baseline gap-x-1.5 text-3xl font-bold tracking-tight text-gold md:text-4xl">
        <span>{price}</span>
        {priceSuffix && (
          <span className="text-sm font-normal tracking-normal text-muted">
            {priceSuffix}
          </span>
        )}
      </p>

      {subPrice && (
        <p className="mt-1.5 text-xs leading-relaxed text-muted lg:min-h-[2.45rem]">
          {subPrice}
        </p>
      )}

      <p className="mt-3 text-base text-muted">{note}</p>

      {features && features.length > 0 && (
        <ul className="mt-5 flex-1 space-y-2.5 border-t border-border/70 pt-5 text-sm leading-relaxed text-text/90">
          {features.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-1 shrink-0 text-gold"
              >
                <path d="m5 12 5 5L20 7" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-7">
        <Link
          href={`/contact?plan=${id}#send-message`}
          prefetch={false}
          className={`w-full ${highlight ? "btn-primary" : "btn-secondary"}`}
        >
          {cta}
        </Link>
      </div>
    </div>
  );
}
