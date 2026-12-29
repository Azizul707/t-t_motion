import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-site max-w-xl text-center">
        <h1 className="text-[36px] leading-[1.12] font-bold tracking-tight text-text md:text-[60px]">
          Page not found
        </h1>
        <div className="mt-8">
          <Link href="/" prefetch={false} className="btn-primary w-full sm:w-auto">
            Go to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
