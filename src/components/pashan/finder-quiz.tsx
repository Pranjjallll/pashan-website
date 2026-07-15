"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { collections } from "@/data/pashan";

const intentions = [
  "Confidence",
  "Focus",
  "Growth",
  "Balance",
  "Strength",
  "Prosperity",
];

export function FinderQuiz() {
  const [selected, setSelected] = useState<string>(intentions[0]);

  const matches = useMemo(
    () => collections.filter((item) => item.seeking.includes(selected)).slice(0, 3),
    [selected]
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="border border-[#1b1b1b] bg-[#0b0b0b] p-8 md:p-10">
        <div className="text-[11px] uppercase tracking-[0.35em] text-[#c9a15d]">
          Interactive Stone Finder
        </div>
        <h2 className="mt-6 max-w-lg text-5xl leading-[0.95] tracking-[-0.04em] text-[#f5f1e8] md:text-7xl">
          Find the quality you want to carry.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-8 text-[#8f8f8f]">
          Choose what you are seeking more of right now. The house will respond with bracelets aligned to that intention.
        </p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {intentions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSelected(item)}
              className={`min-h-14 border px-5 text-left text-[11px] uppercase tracking-[0.32em] transition duration-500 ${
                selected === item
                  ? "border-[#c9a15d] bg-[#13110d] text-[#f5f1e8]"
                  : "border-[#1b1b1b] bg-[#090909] text-[#8f8f8f] hover:border-[#51412a] hover:text-[#f5f1e8]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="border border-[#1b1b1b] bg-[#101010] p-8 md:p-10">
        <div className="text-[11px] uppercase tracking-[0.35em] text-[#c9a15d]">
          Recommendation
        </div>
        <h3 className="mt-4 text-3xl text-[#f5f1e8] md:text-4xl">Seeking more {selected.toLowerCase()}.</h3>
        <div className="mt-8 space-y-4">
          {matches.map((item) => (
            <Link
              key={item.slug}
              href={`/bracelets/${item.slug}`}
              className="block border border-[#1b1b1b] bg-[#0b0b0b] p-6 transition duration-500 hover:border-[#c9a15d]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">
                    {item.collectionName}
                  </div>
                  <div className="mt-2 text-2xl text-[#f5f1e8]">{item.productName}</div>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-[#8f8f8f]">{item.shortDescription}</p>
                </div>
                <div className="text-[11px] uppercase tracking-[0.3em] text-[#f5f1e8]">{item.price}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
