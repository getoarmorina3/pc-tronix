import Image from "next/image";
import { pillars } from "@/lib/site-data";

const iconSrc = {
  coins: "/images/cost.svg",
  bulb: "/images/innovative.svg",
  book: "/images/industry.svg",
  cube: "/images/scale.svg",
};

export function WhatWeDoSection() {
  return (
    <section id="about" className="bg-white pt-10 pb-16 md:pt-14 md:pb-20">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[18px] bg-[#1a1a1a] px-6 py-12 md:px-12 md:py-16 lg:py-[72px]">
          <span className="section-label">What we do</span>
          <div className="relative z-10 mt-6 max-w-[560px]">
            <h2 className="text-[36px] leading-[1.12] font-bold tracking-[-0.03em] text-white md:text-[48px]">
              Simplifying IT
              <br className="hidden sm:block" /> for a complex world.
            </h2>
          </div>
          <div
            aria-hidden
            className="dot-arrow pointer-events-none absolute top-8 right-8 hidden h-[230px] w-[250px] opacity-90 md:block lg:right-20 lg:h-[280px] lg:w-[300px]"
          />
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {pillars.map((item) => (
            <div key={item.title} className="flex flex-col gap-4">
              <Image
                src={iconSrc[item.icon]}
                alt=""
                width={47}
                height={70}
                className="h-[70px] w-auto object-contain object-left"
              />
              <h3 className="text-[20px] font-bold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#6b7280]">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <a
          href="#about"
          className="link-underline mt-10 inline-flex text-[15px] font-medium"
        >
          About PC-TroniX
        </a>
      </div>
    </section>
  );
}
