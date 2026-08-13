"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks, site } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <div className="container-site flex h-[78px] items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/images/logo-mark.png"
            alt=""
            width={40}
            height={40}
            className="size-10 object-contain"
            priority
          />
          <span className="text-[22px] font-bold tracking-tight text-ink">
            PC-TroniX
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex xl:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-[15px] font-medium text-ink/90 transition-colors hover:text-brand"
            >
              {link.label}
              {link.hasMenu ? (
                <ChevronDown className="size-3.5 opacity-60" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <div className="text-right leading-tight">
            <div className="text-[12px] text-muted-foreground">
              Client Support →
            </div>
            <a
              href={`tel:${site.supportPhone.replace(/[^\d+]/g, "")}`}
              className="text-[15px] font-semibold text-ink hover:text-brand"
            >
              {site.supportPhone}
            </a>
          </div>
          <Button
            render={<a href="#contact" />}
            className="h-11 rounded-[4px] bg-brand px-5 text-[15px] font-semibold text-white hover:bg-ink"
          >
            Contact Us
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-[4px] border border-border lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-border bg-white lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <div className="container-site flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-[4px] px-3 py-2.5 text-[15px] font-medium hover:bg-soft"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`tel:${site.supportPhone.replace(/[^\d+]/g, "")}`}
            className="px-3 py-2 text-[15px] font-semibold"
          >
            {site.supportPhone}
          </a>
          <Button
            render={<a href="#contact" onClick={() => setOpen(false)} />}
            className="mt-2 h-11 rounded-[4px] bg-brand text-white hover:bg-ink"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </header>
  );
}
