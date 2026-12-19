"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FEATURED_SPORTS } from "@/lib/content/sports";

const count = FEATURED_SPORTS.length;

/**
 * Home specialities carousel, as on Planity: one large photo with the previous
 * and next ones peeking at the edges, and the text beside it.
 */
export function SportsCarousel() {
  const [index, setIndex] = useState(0);
  const at = (offset: number) => FEATURED_SPORTS[(index + offset + count) % count];
  const sport = at(0);
  const others = FEATURED_SPORTS.filter((item) => item.slug !== sport.slug)
    .map((item) => item.label)
    .join(", ");

  return (
    <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden">
      <div className="flex flex-col gap-10 px-5 sm:px-10 lg:block lg:h-[520px] lg:px-0">
        <Peek sport={at(-1)} className="left-[-330px]" />
        <Peek sport={at(1)} className="right-[-330px]" />
        <div className="relative aspect-[460/520] w-full max-w-[460px] overflow-hidden rounded-[12px] lg:absolute lg:top-0 lg:left-[140px] lg:w-[460px]">
          <Image
            key={sport.slug}
            src={sport.photo}
            alt={sport.alt}
            fill
            sizes="460px"
            className="object-cover"
            style={{ objectPosition: sport.position }}
          />
        </div>
        <div className="flex flex-col lg:absolute lg:top-[50px] lg:left-[680px] lg:w-[520px]">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-muted">SPÉCIALITÉS</p>
          <span aria-hidden className="mt-2.5 -ml-5 block h-0.5 w-10 bg-action" />
          <h2 className="mt-[18px] text-[36px] leading-[1.1] font-normal tracking-[-0.02em] sm:text-[44px]">
            Découvrez nos spécialités
          </h2>
          <div aria-live="polite">
            <h3 className="mt-10 text-[22px] font-semibold">{sport.label}</h3>
            <p className="mt-2 text-lg leading-normal text-body">{sport.text}</p>
          </div>
          <Link
            href={`/coachs?sport=${sport.slug}`}
            className="mt-[18px] self-start text-[15px] font-semibold underline underline-offset-[5px] hover:decoration-2"
          >
            {sport.link}
          </Link>
          <div className="mt-11 flex items-center gap-3">
            <Arrow label="Spécialité précédente" onClick={() => setIndex((index - 1 + count) % count)} path="M15 5l-7 7 7 7" />
            <Arrow label="Spécialité suivante" onClick={() => setIndex((index + 1) % count)} path="M9 5l7 7-7 7" />
            <span className="ml-2 text-sm text-muted">
              {index + 1} / {count} · {others}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Peek({ sport, className }: { sport: (typeof FEATURED_SPORTS)[number]; className: string }) {
  return (
    <div
      aria-hidden
      className={`absolute top-0 hidden h-[520px] w-[400px] overflow-hidden rounded-[12px] opacity-90 lg:block ${className}`}
    >
      <Image src={sport.photo} alt="" fill sizes="400px" className="object-cover" style={{ objectPosition: sport.position }} />
    </div>
  );
}

function Arrow({ label, onClick, path }: { label: string; onClick: () => void; path: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full border border-[#dcd7ce] bg-white transition-colors hover:border-ink"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={path} />
      </svg>
    </button>
  );
}
