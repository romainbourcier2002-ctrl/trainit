"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type GalleryPhoto = { src: string; position?: string; alt: string };

/**
 * "Voir les N photos" button of the profile mosaic and the full-screen viewer
 * it opens: one large photo, arrows, the counter and the thumbnails.
 * Escape, the cross and the arrow keys work as expected.
 */
export function PhotoGallery({ photos, name, className }: { photos: GalleryPhoto[]; name: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const count = photos.length;
  const go = useCallback((step: number) => setIndex((current) => (current + step + count) % count), [count]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    element.addEventListener("keydown", onKey);
    return () => element.removeEventListener("keydown", onKey);
  }, [go]);

  const open = (start: number) => {
    setIndex(start);
    dialog.current?.showModal();
  };
  const photo = photos[index];

  return (
    <>
      <button
        type="button"
        onClick={() => open(0)}
        className={cn(
          "rounded-[8px] bg-white px-3.5 py-2 text-sm font-semibold text-ink shadow-[0_2px_8px_rgb(0_0_0/0.15)] hover:bg-linen",
          className,
        )}
      >
        Voir les {count} photos
      </button>
      <dialog
        ref={dialog}
        aria-label={`Photos de ${name}`}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-0 text-white backdrop:bg-ink"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-6 py-4">
            <span className="text-[15px] font-semibold">
              {name} · {index + 1} / {count}
            </span>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Fermer"
              className="grid size-10 place-items-center rounded-full hover:bg-white/10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            {photo ? (
              <div className="relative size-full">
                <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
              </div>
            ) : null}
            <Arrow side="left" label="Photo précédente" onClick={() => go(-1)} />
            <Arrow side="right" label="Photo suivante" onClick={() => go(1)} />
          </div>
          <ul className="flex justify-center gap-2 overflow-x-auto px-6 py-4">
            {photos.map((item, position) => (
              <li key={item.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setIndex(position)}
                  aria-label={`Photo ${position + 1}`}
                  aria-current={position === index ? "true" : undefined}
                  className={cn(
                    "relative block h-14 w-20 overflow-hidden rounded-[6px] opacity-60 transition-opacity hover:opacity-100",
                    position === index && "opacity-100 ring-2 ring-white",
                  )}
                >
                  <Image src={item.src} alt="" fill sizes="80px" className="object-cover" style={{ objectPosition: item.position }} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}

function Arrow({ side, label, onClick }: { side: "left" | "right"; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink hover:bg-linen",
        side === "left" ? "left-4" : "right-4",
      )}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={side === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}
