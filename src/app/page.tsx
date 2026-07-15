import Link from "next/link";

import { LuxuryScene } from "@/components/pashan/luxury-scene";
import { ButtonLink, Section, SectionLabel } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";
import { collections, journalEntries, rituals } from "@/data/pashan";

export default function Home() {
  const featured = collections.slice(0, 3);

  return (
    <SiteFrame>
      <section className="border-b border-[#1b1b1b]">
        <div className="mx-auto grid min-h-[calc(100vh-134px)] max-w-7xl gap-10 px-6 py-8 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:py-10">
          <div className="flex flex-col justify-end py-12 md:py-20">
            <div className="mb-8 flex items-center gap-4 text-[11px] uppercase tracking-[0.36em] text-[#c9a15d]">
              <span className="h-px w-16 bg-[#c9a15d]" />
              Himalayan gemstone atelier
            </div>
            <h1 className="max-w-4xl text-6xl leading-[0.92] tracking-[-0.05em] text-[#f5f1e8] md:text-8xl">
              Wear Your Intention.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-9 text-[#8f8f8f] md:text-2xl md:leading-10">
              Handcrafted natural gemstone bracelets inspired by the qualities people aspire to cultivate throughout life.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/collections">Explore Collections</ButtonLink>
              <ButtonLink href="/finder" secondary>
                Find Your Bracelet
              </ButtonLink>
            </div>
          </div>
          <LuxuryScene
            title="House Signature . 01"
            subtitle="Dark Marble Still Life"
            metal="#c9a15d"
            bead="#8b5a24"
            stone="#4b3118"
            surface="#171411"
            tall
          />
        </div>
      </section>

      <Section className="py-20 md:py-28">
        <div className="grid gap-12 border border-[#1b1b1b] bg-[#0b0b0b] p-8 md:p-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionLabel>Pashan Story</SectionLabel>
            <h2 className="text-4xl leading-tight text-[#f5f1e8] md:text-6xl">Why PASHAN Exists</h2>
          </div>
          <div className="space-y-7 text-base leading-8 text-[#8f8f8f] md:text-lg">
            <p>PASHAN was created from a simple idea.</p>
            <p>
              People spend their lives pursuing qualities they admire. Confidence. Focus. Growth. Balance. Strength. Prosperity.
            </p>
            <p>
              Across cultures and generations, natural stones have been traditionally associated with these aspirations.
            </p>
            <p>
              PASHAN transforms these stones into objects of everyday wear. Not promises. Not guarantees. Simply meaningful symbols carried with intention.
            </p>
          </div>
        </div>
      </Section>

      <Section className="pb-20 md:pb-28">
        <div className="mb-10 flex items-end justify-between gap-8">
          <div>
            <SectionLabel>Featured Collections</SectionLabel>
            <h2 className="text-4xl text-[#f5f1e8] md:text-6xl">Collections of Purpose</h2>
          </div>
          <Link href="/collections" className="text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">
            View All
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {featured.map((item) => (
            <Link key={item.slug} href={`/bracelets/${item.slug}`} className="group block">
              <LuxuryScene
                title={item.productName}
                subtitle={item.collectionName}
                metal={item.palette.metal}
                bead={item.palette.bead}
                stone={item.palette.stone}
                surface={item.palette.surface}
              />
              <div className="border-x border-b border-[#1b1b1b] bg-[#0b0b0b] p-6">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="text-2xl text-[#f5f1e8] transition duration-500 group-hover:text-[#d7b06a]">
                      {item.collectionName}
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[#8f8f8f]">Traditionally associated with {item.seeking.join(", ")}</p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">{item.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="pb-20 md:pb-28">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="border border-[#1b1b1b] bg-[#101010] p-8 md:p-12">
            <SectionLabel>The PASHAN Experience</SectionLabel>
            <h2 className="text-4xl text-[#f5f1e8] md:text-6xl">More Than A Bracelet</h2>
            <div className="mt-8 grid gap-5 text-sm leading-7 text-[#8f8f8f] md:grid-cols-2">
              <p>Premium bracelet</p>
              <p>Luxury packaging</p>
              <p>Authenticity card</p>
              <p>Complimentary Ganga Jal</p>
            </div>
            <p className="mt-8 max-w-2xl text-base leading-8 text-[#8f8f8f]">
              Included as a symbolic offering inspired by India&apos;s spiritual heritage and traditions. Presented respectfully, without religious promises or exaggerated claims.
            </p>
          </div>
          <LuxuryScene
            title="Presentation Ritual"
            subtitle="Packaging Study"
            metal="#c9a15d"
            bead="#7c5930"
            stone="#3d2d1b"
            surface="#1a1613"
          />
        </div>
      </Section>

      <Section className="pb-20 md:pb-28">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {rituals.map((ritual) => (
            <div key={ritual.title} className="border border-[#1b1b1b] bg-[#0b0b0b] p-7">
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">Rituals</div>
              <h3 className="mt-4 text-2xl text-[#f5f1e8]">{ritual.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#8f8f8f]">{ritual.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="pb-24 md:pb-32">
        <div className="mb-10 flex items-end justify-between gap-8">
          <div>
            <SectionLabel>Journal</SectionLabel>
            <h2 className="text-4xl text-[#f5f1e8] md:text-6xl">Luxury editorial notes from the house.</h2>
          </div>
          <Link href="/journal" className="text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">
            Read Journal
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-5">
          {journalEntries.map((entry) => (
            <Link key={entry.slug} href={`/journal/${entry.slug}`} className="border border-[#1b1b1b] bg-[#0b0b0b] p-6 transition duration-500 hover:border-[#c9a15d]">
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">{entry.category}</div>
              <div className="mt-4 text-2xl text-[#f5f1e8]">{entry.title}</div>
              <p className="mt-4 text-sm leading-7 text-[#8f8f8f]">{entry.excerpt}</p>
            </Link>
          ))}
        </div>
      </Section>
    </SiteFrame>
  );
}
