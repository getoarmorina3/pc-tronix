import Image from "next/image";
import { industries } from "@/lib/site-data";

const thumbs = [
  "/images/hero.jpg",
  "/images/team.jpeg",
  "/images/img-extra2.jpeg",
  "/images/img-extra3.jpg",
  "/images/map.jpg",
  "/images/img-extra1.jpeg",
];

export function IndustriesSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container-site">
        <span className="section-label-light">What we do</span>
        <h2 className="mt-5 max-w-[640px] text-[34px] leading-[1.15] font-bold tracking-[-0.03em] text-ink md:text-[44px]">
          Solving IT challenges in every industry, every day.
        </h2>

        <div className="mt-10 flex flex-wrap gap-3">
          {industries.map((name, i) => (
            <a
              key={name}
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#f0f1f4] py-2 pr-5 pl-2 transition-colors hover:bg-[#e4e6ec]"
            >
              <span className="relative size-10 overflow-hidden rounded-full bg-white">
                <Image
                  src={thumbs[i % thumbs.length]}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </span>
              <span className="text-[15px] font-semibold text-ink">{name}</span>
            </a>
          ))}
        </div>

        <a
          href="#solutions"
          className="link-underline mt-8 inline-flex text-[15px] font-medium"
        >
          View All Industries
        </a>
      </div>
    </section>
  );
}
