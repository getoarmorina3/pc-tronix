"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/lib/site-data";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];

  return (
    <section className="border-t border-[#eef0f3] bg-white py-16 md:py-20">
      <div className="container-site max-w-[920px]">
        <Image
          src="/images/logo-mark.png"
          alt=""
          width={48}
          height={48}
          className="size-12 object-contain"
        />
        <blockquote className="mt-8 text-[24px] leading-[1.45] font-semibold tracking-[-0.02em] text-ink md:text-[32px]">
          “{item.quote}”
        </blockquote>
        <div className="mt-8">
          <div className="text-[16px] font-bold text-ink">{item.name}</div>
          <div className="mt-1 text-[14px] text-[#7a8189]">{item.role}</div>
        </div>

        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() =>
                setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
              }
              className="flex size-10 items-center justify-center rounded-full border border-[#e1e4ea] text-ink hover:bg-soft"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
              className="flex size-10 items-center justify-center rounded-full border border-[#e1e4ea] text-ink hover:bg-soft"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-8">
            <div>
              <div className="text-[10px] font-semibold tracking-[0.12em] text-[#8a9098] uppercase">
                Trusted locally
              </div>
              <div className="mt-1 flex items-center gap-0.5 text-[#e11d48]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <div className="mt-1 text-[11px] font-semibold tracking-[0.08em] text-[#8a9098] uppercase">
                Since 1998
              </div>
            </div>
            <div>
              <div className="text-[22px] font-bold text-ink">4.9</div>
              <div className="flex items-center gap-0.5 text-[#f4b400]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <div className="mt-1 text-[11px] font-semibold tracking-[0.08em] text-[#8a9098] uppercase">
                Customer Reviews
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
