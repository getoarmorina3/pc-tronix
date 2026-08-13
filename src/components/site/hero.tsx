import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-site grid items-center gap-10 pt-10 pb-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pt-14 lg:pb-8">
        <div className="relative z-10 max-w-[560px] py-4">
          <h1 className="text-[40px] leading-[1.08] font-bold tracking-[-0.03em] text-ink sm:text-[52px] lg:text-[58px]">
            Your IT managed by experts, so you can manage your business.
          </h1>
          <p className="mt-5 max-w-[440px] text-[17px] leading-relaxed text-[#5c636a]">
            Flexible, tailored IT services for Harrisburg and Central
            Pennsylvania — trusted since 1998.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              render={<a href="#contact" />}
              className="h-12 rounded-[4px] bg-brand px-6 text-[15px] font-semibold text-white hover:bg-ink"
            >
              Schedule a Free Consultation
            </Button>
            <Button
              render={<a href="#solutions" />}
              variant="secondary"
              className="h-12 rounded-[4px] bg-[#e8ecff] px-6 text-[15px] font-semibold text-brand hover:bg-[#dce2ff]"
            >
              Services
            </Button>
          </div>
        </div>

        <div className="relative -mx-5 min-h-[320px] sm:mx-0 sm:min-h-[420px] lg:min-h-[520px]">
          <div className="hero-clip absolute inset-0 overflow-hidden bg-[#dfe3ea] lg:left-[-8%]">
            <Image
              src="/images/hero.jpg"
              alt="PC-TroniX technician providing IT support"
              fill
              priority
              className="object-cover object-[center_20%]"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
