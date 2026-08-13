import { Star } from "lucide-react";
import { stats } from "@/lib/site-data";

export function StatsBar() {
  return (
    <section className="border-y border-[#e6e8ec] bg-white">
      <div className="container-site grid grid-cols-2 divide-x divide-[#e6e8ec] md:grid-cols-5">
        <div className="col-span-2 flex flex-col items-start justify-center gap-1 px-4 py-7 md:col-span-1 md:px-5">
          <div className="text-[10px] font-semibold tracking-[0.12em] text-[#8a9098] uppercase">
            Reviewed by
          </div>
          <div className="text-[22px] font-bold tracking-tight text-ink">
            Local Clients
          </div>
          <div className="flex items-center gap-0.5 text-[#e11d48]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-3.5 fill-current" />
            ))}
          </div>
          <div className="text-[11px] font-semibold tracking-[0.08em] text-[#8a9098] uppercase">
            Since 1998
          </div>
        </div>

        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col justify-center px-4 py-7 md:px-5"
          >
            <div className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-[28px] leading-none font-bold tracking-tight text-ink md:text-[32px]">
                {stat.value}
              </span>
              {stat.suffix ? (
                <span className="text-[18px] font-medium text-ink md:text-[20px]">
                  {stat.suffix}
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-[13px] leading-snug text-[#7a8189]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
