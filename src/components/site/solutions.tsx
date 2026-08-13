import {
  Cloud,
  Handshake,
  MonitorSmartphone,
  Puzzle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { solutions } from "@/lib/site-data";

const icons = {
  managed: Puzzle,
  consulting: Users,
  security: ShieldCheck,
  web: MonitorSmartphone,
  mobile: Handshake,
  cloud: Cloud,
};

export function SolutionsSection() {
  return (
    <section id="solutions" className="bg-soft-blue py-16 md:py-20">
      <div className="container-site">
        <span className="section-label-light !bg-white">How we do</span>
        <h2 className="mt-5 text-[36px] font-bold tracking-[-0.03em] text-ink md:text-[44px]">
          Solutions
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article
                key={item.title}
                className="flex flex-col rounded-[12px] bg-white p-7 shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
              >
                <Icon className="size-9 text-brand" strokeWidth={1.4} />
                <h3 className="mt-5 text-[22px] font-bold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#6b7280]">
                  {item.body}
                </p>
                <div className="mt-6 border-t border-[#eef0f3] pt-4">
                  <a
                    href="#contact"
                    className="text-[15px] font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
                  >
                    Learn more
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            render={<a href="#solutions" />}
            className="h-12 rounded-[4px] bg-brand px-7 text-[15px] font-semibold text-white hover:bg-ink"
          >
            View All Solutions
          </Button>
        </div>
      </div>
    </section>
  );
}
