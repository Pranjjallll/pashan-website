import Link from "next/link";

import { PageIntro } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";
import { journalEntries } from "@/data/pashan";

export default function JournalPage() {
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="Journal"
        title="House articles on natural stones and intentional living."
        text="Editorial writing from the PASHAN house, exploring history, adornment, symbolism, and the design of slower luxury."
      />
      <div className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 md:grid-cols-2 md:px-10 md:pb-32 xl:grid-cols-3">
        {journalEntries.map((entry) => (
          <Link key={entry.slug} href={`/journal/${entry.slug}`} className="border border-[#1b1b1b] bg-[#0b0b0b] p-8 transition duration-500 hover:border-[#c9a15d]">
            <div className="text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">{entry.category}</div>
            <h2 className="mt-4 text-3xl text-[#f5f1e8]">{entry.title}</h2>
            <p className="mt-5 text-sm leading-8 text-[#8f8f8f]">{entry.excerpt}</p>
            <div className="mt-8 text-[11px] uppercase tracking-[0.3em] text-[#f5f1e8]">Read Article</div>
          </Link>
        ))}
      </div>
    </SiteFrame>
  );
}
