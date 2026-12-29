import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="container-site flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between md:py-12">
        <div className="flex flex-col gap-3">
          <Link
            href="/"
            prefetch={false}
            className="inline-flex min-h-[44px] w-fit items-center gap-2.5 text-text no-underline"
          >
            <Image
              src="/brand/logo.png"
              alt={site.name}
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 object-contain"
            />
            <span className="text-base font-bold tracking-tight text-text">
              {site.name}
            </span>
          </Link>
          <p className="max-w-xs text-base text-muted">{site.tagline}</p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-1 md:justify-end"
        >
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="inline-flex min-h-[44px] items-center text-base text-muted transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-base font-medium text-gold transition-colors hover:text-text"
          >
            Facebook
          </a>
        </nav>
      </div>
    </footer>
  );
}
