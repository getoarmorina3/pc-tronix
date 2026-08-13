"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  footerCompany,
  footerSolutions,
  site,
} from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer>
      <div className="relative overflow-hidden bg-black text-white">
        <div className="container-site grid gap-12 py-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <h4 className="text-[18px] font-bold">Solutions</h4>
                <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
                  {footerSolutions.map((item) => (
                    <a
                      key={item}
                      href="#solutions"
                      className="text-[14px] text-white/70 transition-colors hover:text-white"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-[18px] font-bold">Company</h4>
                <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
                  {footerCompany.map((item) => (
                    <a
                      key={item}
                      href="#contact"
                      className="text-[14px] text-white/70 transition-colors hover:text-white"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form
              className="mt-10 flex max-w-[480px] flex-col gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                placeholder="Don't miss out updates"
                className="h-12 rounded-[4px] border-white/25 bg-transparent text-white placeholder:text-white/45"
              />
              <label className="flex items-start gap-2 text-[12px] text-white/55">
                <Checkbox className="mt-0.5 border-white/30" />
                I agree to receive email updates and accept the privacy policy.
              </label>
              <Button
                type="submit"
                className="mt-1 h-11 w-fit rounded-[4px] bg-brand px-5 text-[14px] font-semibold text-white hover:bg-white hover:text-ink"
              >
                Send
                <ArrowRight data-icon="inline-end" />
              </Button>
            </form>
          </div>

          <div className="relative flex min-h-[280px] flex-col items-center justify-center text-center">
            <div aria-hidden className="dot-grid absolute inset-0 opacity-70" />
            <Image
              src="/images/logo-footer-clear.png"
              alt="PC-TroniX"
              width={220}
              height={56}
              className="relative z-10 h-14 w-auto object-contain"
            />
            <Button
              render={<a href="#contact" />}
              className="relative z-10 mt-6 h-12 rounded-[4px] bg-brand px-6 text-[15px] font-semibold text-white hover:bg-white hover:text-ink"
            >
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-[#e8eaee] bg-white">
        <div className="container-site grid gap-6 py-6 md:grid-cols-[1fr_1.2fr_1fr] md:items-center">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.12em] text-[#8a9098] uppercase">
              Serving Central PA
            </div>
            <div className="mt-1 text-[15px] font-bold text-ink">Since 1998</div>
          </div>
          <div className="text-[14px] leading-relaxed text-[#5c636a]">
            <div>{site.address}</div>
            <div className="mt-1">
              T: {site.supportPhone} · Sales: {site.salesPhone}
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-[13px] font-medium text-ink md:justify-end">
            {["LinkedIn", "Facebook", "YouTube"].map((s) => (
              <a key={s} href="#contact" className="hover:text-brand">
                {s}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-[#eef0f3]">
          <div className="container-site flex flex-col gap-2 py-4 text-[12px] text-[#8a9098] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} PC-TroniX. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#contact" className="hover:text-ink">
                Terms & Conditions
              </a>
              <a href="#contact" className="hover:text-ink">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
