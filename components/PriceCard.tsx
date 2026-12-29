import Link from "next/link";

interface PriceCardProps {
  id: string;
  name: string;
  price: string;
  note: string;
  cta: string;
  highlight?: boolean;
}

export function PriceCard({
  id,
  name,
  price,
  note,
  cta,
  highlight = false,
}: PriceCardProps) {
  return (
    <div
      className={`card-hover flex h-full flex-col rounded-2xl border bg-surface p-6 md:p-7 ${
        highlight ? "border-gold/60" : "border-border"
      }`}
    >
      <h2 className="text-xl font-bold text-text">{name}</h2>
      <p className="mt-3 text-3xl font-bold tracking-tight text-gold md:text-4xl">
        {price}
      </p>
      <p className="mt-3 flex-1 text-base text-muted">{note}</p>
      <Link
        href={`/contact?plan=${id}#send-message`}
        prefetch={false}
        className={`mt-6 w-full ${highlight ? "btn-primary" : "btn-secondary"}`}
      >
        {cta}
      </Link>
    </div>
  );
}
