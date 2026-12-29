import { site } from "@/lib/site";

export function BottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
      <a
        href={site.messenger}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary min-h-[48px] w-full"
      >
        Message us
      </a>
    </div>
  );
}
