"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { vendorCategories } from "@/lib/site-data";

export function VendorsSection() {
  const [start, setStart] = useState(0);
  const visible = [
    vendorCategories[start % vendorCategories.length],
    vendorCategories[(start + 1) % vendorCategories.length],
    vendorCategories[(start + 2) % vendorCategories.length],
  ];

  return (
    <section className="bg-[#141414] py-16 text-white md:py-20">
      <div className="container-site">
        <span className="section-label !bg-[#2a2a2a]">What we use</span>
        <h2 className="mt-5 max-w-[640px] text-[34px] leading-[1.15] font-bold tracking-[-0.03em] md:text-[44px]">
          Bringing the best IT vendors to you.
        </h2>
        <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-white/65">
          Working only with proven platforms to ensure quality of service—and to
          bring practical, modern technology to Central Pennsylvania businesses.
        </p>

        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous"
            onClick={() =>
              setStart((s) => (s - 1 + vendorCategories.length) % vendorCategories.length)
            }
            className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 hover:bg-white/5"
          >
            <ChevronLeft className="size-4" />
          </button>
          <div className="rounded-full border border-white/15 px-5 py-2 text-[14px] font-medium">
            Your IT Challenges
          </div>
          <button
            type="button"
            aria-label="Next"
            onClick={() => setStart((s) => (s + 1) % vendorCategories.length)}
            className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 hover:bg-white/5"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {visible.map((card) => (
            <article
              key={card.title}
              className="flex min-h-[260px] flex-col rounded-[12px] bg-[#1f1f1f] p-7"
            >
              <h3 className="text-[22px] font-bold tracking-tight">{card.title}</h3>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-white/60">
                {card.body}
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-3 text-[14px] font-medium text-white"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-white/10">
                  <Plus className="size-4" />
                </span>
                View more
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
