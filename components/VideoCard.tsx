"use client";

import { useEffect, useId, useRef, useState } from "react";

const PLAY_EVENT = "ttmotion:video-play";

interface VideoCardProps {
  src: string;
  title: string;
  available: boolean;
  hero?: boolean;
  showTitle?: boolean;
}

export function VideoCard({
  src,
  title,
  available,
  hero = false,
  showTitle = true,
}: VideoCardProps) {
  const id = useId();
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  const [shouldAutoPlay, setShouldAutoPlay] = useState(hero);
  const [nearViewport, setNearViewport] = useState(hero);

  const posterSrc = src.replace(/\.mp4$/i, "-poster.jpg");

  useEffect(() => {
    if (!hero) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const reduced = mq.matches;
      setShouldAutoPlay(!reduced);
      if (reduced && videoRef.current) {
        videoRef.current.pause();
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [hero]);

  useEffect(() => {
    if (hero || nearViewport) return;
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hero, nearViewport]);

  useEffect(() => {
    const onOtherPlay = (event: Event) => {
      const detail = (event as CustomEvent<{ id: string }>).detail;
      if (!detail || detail.id === id) return;
      const el = videoRef.current;
      if (!el) return;
      if (hero) {
        el.muted = true;
        setMuted(true);
      } else {
        el.pause();
      }
    };
    window.addEventListener(PLAY_EVENT, onOtherPlay);
    return () => window.removeEventListener(PLAY_EVENT, onOtherPlay);
  }, [hero, id]);

  const notifyPlay = () => {
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: { id } }));
  };

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !muted;
    el.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) {
      notifyPlay();
      if (el.paused) {
        el.play().catch(() => {
          /* Ignore autoplay block */
        });
      }
    }
  };

  const showPlaceholder = !available || failed;
  const mediaSrc = hero ? src : `${src}#t=0.1`;

  return (
    <figure ref={cardRef} className="flex flex-col">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-border bg-surface">
        <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full border border-gold/50 bg-bg/85 px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-gold">
          SAMPLE
        </span>

        {showPlaceholder ? (
          <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-bg text-gold">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
              </svg>
            </div>
            <p className="text-base font-semibold text-text">
              Sample coming soon
            </p>
          </div>
        ) : hero ? (
          <>
            <video
              ref={videoRef}
              src={mediaSrc}
              poster={posterSrc}
              aria-label={`${title} sample ad video`}
              autoPlay={shouldAutoPlay}
              muted={muted}
              loop
              playsInline
              preload="metadata"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? "Turn sound on" : "Mute video"}
              aria-pressed={!muted}
              className="absolute right-3 bottom-3 z-10 inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-border bg-bg/85 px-3 text-xs font-semibold text-text hover:border-gold"
            >
              {muted ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 5L6 9H2v6h4l5 4V5Z" />
                  <path d="m22 9-6 6" />
                  <path d="m16 9 6 6" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 5L6 9H2v6h4l5 4V5Z" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              )}
              <span>{muted ? "Sound" : "Mute"}</span>
            </button>
          </>
        ) : (
          <video
            ref={videoRef}
            src={mediaSrc}
            poster={posterSrc}
            aria-label={`${title} sample ad video`}
            controls
            playsInline
            preload={nearViewport ? "metadata" : "none"}
            onPlay={notifyPlay}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <figcaption className="mt-3 flex items-baseline justify-between gap-3">
        {showTitle && (
          <span className="text-base font-semibold text-text">{title}</span>
        )}
        <span className="text-sm text-muted">Not client work</span>
      </figcaption>
    </figure>
  );
}
