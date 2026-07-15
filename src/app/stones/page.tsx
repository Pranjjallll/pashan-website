import Link from "next/link";

import { LuxuryScene } from "@/components/pashan/luxury-scene";
import { PageIntro } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";
import { collections, stones } from "@/data/pashan";

export default function StonesPage() {
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="Our Stones"
        title="Natural materials, refined into a house language."
        text="Each stone is presented through history, design, and symbolism. We use language of tradition and association, never promises of outcome."
      />
      <div className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 md:px-10 md:pb-32">
        {stones.map((stone) => {
          const collection = collections.find((item) => item.slug === stone.slug)!;

          return (
            <div key={stone.name} className="grid overflow-hidden border border-[#1b1b1b] bg-[#0b0b0b] lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-8 md:p-12">
                <div className="text-[11px] uppercase tracking-[0.34em] text-[#c9a15d]">Editorial Stone Note</div>
                <h2 className="mt-4 text-4xl text-[#f5f1e8] md:text-5xl">{stone.name}</h2>
                <p className="mt-6 text-lg leading-8 text-[#f5f1e8]">{stone.line}</p>
                <p className="mt-6 max-w-2xl text-sm leading-7 text-[#8f8f8f]">{stone.body}</p>
                <Link href={`/bracelets/${stone.slug}`} className="mt-8 inline-flex text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">
                  Discover the collection
                </Link>
              </div>
              <LuxuryScene
                title={collection.productName}
                subtitle={stone.name}
                metal={collection.palette.metal}
                bead={collection.palette.bead}
                stone={collection.palette.stone}
                surface={collection.palette.surface}
                className="min-h-[360px]"
              />
            </div>
          );
        })}
      </div>
    </SiteFrame>
  );
}
