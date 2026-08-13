"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { benefits, nextSteps, site } from "@/lib/site-data";

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[42%] bg-[#1a1a1a]" />
      <div className="absolute inset-x-0 bottom-0 h-[58%] bg-soft-blue" />

      <div className="container-site relative grid gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-20">
        <div>
          <span className="section-label">Contact us</span>
          <h2 className="mt-5 max-w-[480px] text-[34px] leading-[1.15] font-bold tracking-[-0.03em] text-white md:text-[44px]">
            Partner with Us for Comprehensive IT
          </h2>

          <div className="mt-16 max-w-[520px] text-ink md:mt-24">
            <p className="text-[16px] leading-relaxed text-[#4b5563]">
              We&apos;re happy to answer any questions you may have and help you
              determine which of our services best fit your needs.
            </p>
            <p className="mt-5 text-[16px] font-semibold">
              Call us at:{" "}
              <a
                href={`tel:${site.salesPhone.replace(/[^\d+]/g, "")}`}
                className="hover:text-brand"
              >
                {site.salesPhone}
              </a>
            </p>

            <h3 className="mt-10 text-[18px] font-bold">Your benefits:</h3>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {benefits.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-[15px]">
                  <span className="flex size-5 items-center justify-center rounded-full bg-brand text-white">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <h3 className="mt-10 text-[16px] font-bold">What happens next?</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {nextSteps.map((step, i) => (
                <div
                  key={step}
                  className="relative border-l border-[#cfd5e2] pl-4 sm:border-l-0 sm:border-none sm:pl-0"
                >
                  <div className="text-[28px] font-bold text-ink">{i + 1}</div>
                  <p className="mt-1 text-[14px] leading-snug text-[#4b5563]">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[12px] bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.12)] md:p-8 lg:-mb-8 lg:mt-4">
          <h3 className="text-center text-[22px] font-bold tracking-tight text-ink">
            Schedule a Free Consultation
          </h3>
          <div className="mx-auto mt-2 flex justify-center text-ink" aria-hidden>
            ↓
          </div>

          <form
            className="mt-6 flex flex-col gap-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#4b5563]">
                First name
                <Input className="h-11 rounded-[4px]" name="firstName" />
              </label>
              <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#4b5563]">
                Last name
                <Input className="h-11 rounded-[4px]" name="lastName" />
              </label>
            </div>
            <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#4b5563]">
              Company / Organization
              <Input className="h-11 rounded-[4px]" name="company" />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#4b5563]">
              Company email
              <Input className="h-11 rounded-[4px]" type="email" name="email" />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#4b5563]">
              Phone
              <Input className="h-11 rounded-[4px]" type="tel" name="phone" />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#4b5563]">
              How Can We Help You?
              <select
                name="help"
                className="h-11 rounded-[4px] border border-input bg-transparent px-3 text-[14px] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                defaultValue=""
              >
                <option value="" disabled>
                  Select Option
                </option>
                {["Managed IT Services", "Cloud Backup", "Cyber Security", "Office 365 & VoIP", "Infrastructure Design", "Other"].map(
                  (opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ),
                )}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#4b5563]">
              Message
              <Textarea
                name="message"
                className="min-h-[110px] rounded-[4px]"
                placeholder="To better assist you, please describe how we can help..."
              />
            </label>
            <Button
              type="submit"
              className="mt-2 h-12 w-fit rounded-[4px] bg-brand px-8 text-[15px] font-semibold text-white hover:bg-ink"
            >
              Submit
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
