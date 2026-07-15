import { LuxuryScene } from "@/components/pashan/luxury-scene";
import { PageIntro } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";
import { rituals } from "@/data/pashan";

export default function RitualsPage() {
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="Rituals"
        title="How intention enters daily routine."
        text="PASHAN is designed to sit inside the rhythms people already keep: preparation, work, reflection, and mindful pause."
      />
      <div className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 md:px-10 md:pb-32">
        {rituals.map((ritual, index) => (
          <div key={ritual.title} className="grid overflow-hidden border border-[#1b1b1b] bg-[#0b0b0b] lg:grid-cols-[0.95fr_1.05fr]">
            {index % 2 === 0 ? (
              <>
                <div className="p-8 md:p-12">
                  <div className="text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">Lifestyle Ritual</div>
                  <h2 className="mt-5 text-4xl text-[#f5f1e8] md:text-5xl">{ritual.title}</h2>
                  <p className="mt-6 max-w-2xl text-sm leading-8 text-[#8f8f8f]">{ritual.text}</p>
                </div>
                <LuxuryScene
                  title={ritual.title}
                  subtitle="Intentional Living"
                  metal="#c9a15d"
                  bead={index % 3 === 0 ? "#8b5a24" : index % 3 === 1 ? "#29553d" : "#5a3979"}
                  stone={index % 3 === 0 ? "#4a3421" : index % 3 === 1 ? "#2c4736" : "#372444"}
                  surface="#171515"
                  className="min-h-[340px]"
                />
              </>
            ) : (
              <>
                <LuxuryScene
                  title={ritual.title}
                  subtitle="Intentional Living"
                  metal="#c9a15d"
                  bead={index % 3 === 0 ? "#8b5a24" : index % 3 === 1 ? "#29553d" : "#5a3979"}
                  stone={index % 3 === 0 ? "#4a3421" : index % 3 === 1 ? "#2c4736" : "#372444"}
                  surface="#171515"
                  className="min-h-[340px]"
                />
                <div className="p-8 md:p-12">
                  <div className="text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">Lifestyle Ritual</div>
                  <h2 className="mt-5 text-4xl text-[#f5f1e8] md:text-5xl">{ritual.title}</h2>
                  <p className="mt-6 max-w-2xl text-sm leading-8 text-[#8f8f8f]">{ritual.text}</p>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </SiteFrame>
  );
}
