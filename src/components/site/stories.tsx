import Image from "next/image";
import { Check } from "lucide-react";
import { stories } from "@/lib/site-data";

const covers = [
  "/images/logo-mark.png",
  "/images/img-extra2.jpeg",
  "/images/map.jpg",
];

export function StoriesSection() {
  return (
    <section id="stories" className="bg-white py-16 md:py-20">
      <div className="container-site">
        <span className="section-label-light">Where we do</span>
        <h2 className="mt-5 text-[34px] font-bold tracking-[-0.03em] text-ink md:text-[44px]">
          Success Stories
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {stories.map((story, i) => (
            <article
              key={story.title}
              className="overflow-hidden rounded-[12px] border border-[#e8eaee] bg-white"
            >
              <div className="relative flex h-[180px] items-center justify-center bg-[#0b1a4a]">
                <Image
                  src={covers[i % covers.length]}
                  alt=""
                  fill
                  className={
                    i === 0
                      ? "object-contain p-12"
                      : "object-cover opacity-80"
                  }
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <div className="text-[11px] font-semibold tracking-[0.1em] text-[#8a9098] uppercase">
                  {story.category}
                </div>
                <h3 className="mt-3 text-[20px] leading-snug font-bold tracking-tight text-ink">
                  {story.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#6b7280]">
                  {story.body}
                </p>
                <ul className="mt-4 flex flex-col gap-1.5">
                  {story.tags.map((tag) => (
                    <li
                      key={tag}
                      className="flex items-center gap-2 text-[13px] text-[#5c636a]"
                    >
                      <Check className="size-3.5 text-[#8a9098]" />
                      {tag}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-5 inline-flex text-[14px] font-semibold text-ink hover:text-brand"
                >
                  Learn more
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
