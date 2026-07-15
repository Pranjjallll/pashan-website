import Link from "next/link";
import { ReactNode } from "react";

import { navLinks } from "@/data/pashan";

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f1e8]">
      <div className="border-b border-[#6c5229] bg-[#c9a15d] px-4 py-2 text-[10px] uppercase tracking-[0.34em] text-[#050505] md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 md:flex-row">
          <span>Haridwar . Himalayan inspired . Handmade in India</span>
          <span>Complimentary authenticity card with every piece</span>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-[#1b1b1b] bg-[#050505]/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-5 md:px-10 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3b2d17] text-[#c9a15d]">
              P
            </div>
            <div>
              <div className="font-serif text-3xl tracking-[0.12em] text-[#f5f1e8]">Pashan</div>
              <div className="text-[10px] uppercase tracking-[0.34em] text-[#8f8f8f]">
                Stone . Energy . Intention
              </div>
            </div>
          </Link>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.3em] text-[#b4b4b4] md:justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition duration-500 hover:text-[#d7b06a]"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/finder" className="transition duration-500 hover:text-[#d7b06a]">
              Find Your Bracelet
            </Link>
            <Link href="/rituals" className="transition duration-500 hover:text-[#d7b06a]">
              Rituals
            </Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-24 border-t border-[#1b1b1b] bg-[#0b0b0b]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:px-10 lg:grid-cols-[1.1fr_0.8fr_0.8fr_1fr]">
          <div className="space-y-5">
            <div className="font-serif text-4xl text-[#f5f1e8]">Pashan</div>
            <p className="max-w-md text-sm leading-7 text-[#8f8f8f]">
              A luxury natural stone house creating modern bracelets as quiet symbols of the qualities people choose to cultivate.
            </p>
          </div>
          <div>
            <div className="mb-4 text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">House</div>
            <div className="space-y-3 text-sm text-[#b4b4b4]">
              <Link href="/collections" className="block hover:text-[#f5f1e8]">Collections</Link>
              <Link href="/stones" className="block hover:text-[#f5f1e8]">Our Stones</Link>
              <Link href="/brand" className="block hover:text-[#f5f1e8]">The Brand</Link>
            </div>
          </div>
          <div>
            <div className="mb-4 text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Editorial</div>
            <div className="space-y-3 text-sm text-[#b4b4b4]">
              <Link href="/journal" className="block hover:text-[#f5f1e8]">Journal</Link>
              <Link href="/rituals" className="block hover:text-[#f5f1e8]">Rituals</Link>
              <Link href="/finder" className="block hover:text-[#f5f1e8]">Stone Finder</Link>
            </div>
          </div>
          <div>
            <div className="mb-4 text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Concierge</div>
            <div className="space-y-3 text-sm text-[#b4b4b4]">
              <p>We respond to every message personally.</p>
              <p>care@pashan.house</p>
              <Link href="/contact" className="inline-flex border border-[#c9a15d] px-5 py-3 text-[11px] uppercase tracking-[0.32em] text-[#f5f1e8] hover:text-[#d7b06a]">
                Contact Concierge
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
