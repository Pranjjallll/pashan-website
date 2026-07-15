import Link from "next/link";

import { LuxuryScene } from "@/components/pashan/luxury-scene";
import { PageIntro } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";
import { collections } from "@/data/pashan";

export default function CollectionsPage() {
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="Collections"
        title="Collections of Purpose"
        text="Each bracelet begins with a natural stone long valued for the qualities it symbolizes. Explore the house collections and enter each product page directly."
      />
      <div className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 md:px-10 md:pb-32">
        {collections.map((item) => (
          <Link
            key={item.slug}
            href={`/bracelets/${item.slug}`}
            className="grid overflow-hidden border border-[#1b1b1b] bg-[#0b0b0b] transition duration-500 hover:border-[#c9a15d] lg:grid-cols-[0.95fr_1.05fr]"
          >
            <LuxuryScene
              title={item.productName}
              subtitle={item.collectionName}
              metal={item.palette.metal}
              bead={item.palette.bead}
              stone={item.palette.stone}
              surface={item.palette.surface}
              className="min-h-[340px]"
            />
            <div className="flex flex-col justify-between p-8 md:p-10">
              <div>
                <div className="text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">{item.stone}</div>
                <h2 className="mt-4 text-4xl text-[#f5f1e8] md:text-5xl">{item.collectionName}</h2>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#8f8f8f]">{item.shortDescription}</p>
              </div>
              <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.32em] text-[#8f8f8f]">Traditionally associated with</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.seeking.map((quality) => (
                      <span key={quality} className="border border-[#2a2a2a] px-3 py-2 text-[11px] uppercase tracking-[0.3em] text-[#f5f1e8]">
                        {quality}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] uppercase tracking-[0.3em] text-[#8f8f8f]">Price</div>
                  <div className="mt-2 text-2xl text-[#f5f1e8]">{item.price}</div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </SiteFrame>
  );
}
