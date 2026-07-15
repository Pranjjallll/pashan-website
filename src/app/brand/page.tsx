import { LuxuryScene } from "@/components/pashan/luxury-scene";
import { PageIntro } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";

export default function BrandPage() {
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="The Brand"
        title="A luxury house shaped by stone, discipline, and atmosphere."
        text="PASHAN is built like an editorial fashion house: restrained copy, precise objects, dark interiors, and a slower sense of value."
      />
      <div className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 md:px-10 md:pb-32">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="border border-[#1b1b1b] bg-[#0b0b0b] p-8 md:p-12">
            <div className="text-[11px] uppercase tracking-[0.34em] text-[#c9a15d]">House Perspective</div>
            <h2 className="mt-5 text-4xl text-[#f5f1e8] md:text-6xl">Why PASHAN Exists</h2>
            <div className="mt-8 space-y-6 text-sm leading-8 text-[#8f8f8f] md:text-base">
              <p>PASHAN was created from a simple idea.</p>
              <p>People spend their lives pursuing qualities they admire: confidence, focus, growth, balance, strength, prosperity.</p>
              <p>Across cultures and generations, natural stones have been traditionally associated with these aspirations.</p>
              <p>PASHAN transforms these stones into objects of everyday wear. Not promises. Not guarantees. Simply meaningful symbols carried with intention.</p>
            </div>
          </div>
          <LuxuryScene
            title="House Interior"
            subtitle="PASHAN Atelier"
            metal="#c9a15d"
            bead="#7e5e38"
            stone="#4b3424"
            surface="#181412"
          />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="border border-[#1b1b1b] bg-[#101010] p-7">
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Design</div>
            <p className="mt-4 text-sm leading-7 text-[#8f8f8f]">Dark marble surfaces, restrained gold detailing, and high-contrast compositions create a luxury mood closer to a watch campaign than a wellness marketplace.</p>
          </div>
          <div className="border border-[#1b1b1b] bg-[#101010] p-7">
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Materials</div>
            <p className="mt-4 text-sm leading-7 text-[#8f8f8f]">Natural stones are selected for depth, texture, finish, and symbolic heritage, then refined into bracelets designed to hold their own beside tailored dressing.</p>
          </div>
          <div className="border border-[#1b1b1b] bg-[#101010] p-7">
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Experience</div>
            <p className="mt-4 text-sm leading-7 text-[#8f8f8f]">Every order is treated like a house purchase: presentation box, authenticity card, symbolic Ganga Jal offering, and personal concierge support.</p>
          </div>
        </div>
      </div>
    </SiteFrame>
  );
}
