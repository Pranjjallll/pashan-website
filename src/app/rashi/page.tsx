"use client";

import Link from "next/link";
import { useMemo } from "react";

import { LuxuryScene } from "@/components/pashan/luxury-scene";
import { ButtonLink, Section, SectionLabel } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";
import { collections, getCollectionBySlug } from "@/data/pashan";

type ZodiacSign = {
  id: string;
  symbol: string;
  name: string;
  dateRange: string;
  rulingPlanet: string;
  element: string;
  description: string;
  strengths: string[];
  challenges: string[];
  stones: string[];
  collectionSlug: string;
};

const zodiacSigns: ZodiacSign[] = [
  {
    id: "aries",
    symbol: "Ari",
    name: "Aries",
    dateRange: "21 March - 19 April",
    rulingPlanet: "Mars",
    element: "Fire",
    description:
      "Historically connected to directness, courage, and forward motion, Aries is often read as a sign of beginnings and decisive energy.",
    strengths: ["Initiative", "Boldness", "Momentum"],
    challenges: ["Impatience", "Reactivity", "Restlessness"],
    stones: ["Tiger Eye", "Pyrite", "Lava Stone"],
    collectionSlug: "natural-tiger-eye-bracelet",
  },
  {
    id: "taurus",
    symbol: "Tau",
    name: "Taurus",
    dateRange: "20 April - 20 May",
    rulingPlanet: "Venus",
    element: "Earth",
    description:
      "Traditionally associated with stability, sensual refinement, and endurance, Taurus is often linked with measured growth and grounded taste.",
    strengths: ["Consistency", "Patience", "Presence"],
    challenges: ["Rigidity", "Overattachment", "Resistance to change"],
    stones: ["Green Quartz", "Hematite", "Pyrite"],
    collectionSlug: "natural-green-quartz-bracelet",
  },
  {
    id: "gemini",
    symbol: "Gem",
    name: "Gemini",
    dateRange: "21 May - 20 June",
    rulingPlanet: "Mercury",
    element: "Air",
    description:
      "Gemini has long been symbolically linked with exchange, curiosity, and agile perception, often expressed through conversation and movement.",
    strengths: ["Adaptability", "Curiosity", "Communication"],
    challenges: ["Scattered focus", "Overthinking", "Inconsistency"],
    stones: ["Hematite", "Tiger Eye", "Amethyst"],
    collectionSlug: "natural-hematite-bracelet",
  },
  {
    id: "cancer",
    symbol: "Can",
    name: "Cancer",
    dateRange: "21 June - 22 July",
    rulingPlanet: "Moon",
    element: "Water",
    description:
      "Inspired by memory, emotional intelligence, and protective instinct, Cancer is often read through themes of interior life and belonging.",
    strengths: ["Sensitivity", "Loyalty", "Intuition"],
    challenges: ["Moodiness", "Withdrawal", "Overprotection"],
    stones: ["Amethyst", "Green Quartz", "Signature Blend"],
    collectionSlug: "natural-amethyst-bracelet",
  },
  {
    id: "leo",
    symbol: "Leo",
    name: "Leo",
    dateRange: "23 July - 22 August",
    rulingPlanet: "Sun",
    element: "Fire",
    description:
      "Historically connected to radiance, confidence, and expressive leadership, Leo is often associated with presence shaped by warmth and conviction.",
    strengths: ["Charisma", "Confidence", "Generosity"],
    challenges: ["Pride", "Dramatic reactions", "Need for validation"],
    stones: ["Tiger Eye", "Pyrite", "Signature Blend"],
    collectionSlug: "natural-tiger-eye-bracelet",
  },
  {
    id: "virgo",
    symbol: "Vir",
    name: "Virgo",
    dateRange: "23 August - 22 September",
    rulingPlanet: "Mercury",
    element: "Earth",
    description:
      "Virgo is traditionally associated with clarity, precision, and care. Its symbolism often centers on refinement, discipline, and thoughtful service.",
    strengths: ["Discernment", "Reliability", "Discipline"],
    challenges: ["Perfectionism", "Self-critique", "Rigidity"],
    stones: ["Hematite", "Green Quartz", "Amethyst"],
    collectionSlug: "natural-hematite-bracelet",
  },
  {
    id: "libra",
    symbol: "Lib",
    name: "Libra",
    dateRange: "23 September - 22 October",
    rulingPlanet: "Venus",
    element: "Air",
    description:
      "Symbolically linked with harmony, proportion, and diplomacy, Libra often appears in tradition as a sign that seeks beauty through balance.",
    strengths: ["Grace", "Fairness", "Social intelligence"],
    challenges: ["Indecision", "Avoidance", "People-pleasing"],
    stones: ["Amethyst", "Green Quartz", "Signature Blend"],
    collectionSlug: "natural-amethyst-bracelet",
  },
  {
    id: "scorpio",
    symbol: "Sco",
    name: "Scorpio",
    dateRange: "23 October - 21 November",
    rulingPlanet: "Mars",
    element: "Water",
    description:
      "Scorpio has long been associated with intensity, privacy, and transformation, often interpreted as a sign of depth, discipline, and inner force.",
    strengths: ["Depth", "Resolve", "Magnetism"],
    challenges: ["Control", "Secrecy", "Extremes"],
    stones: ["Lava Stone", "Hematite", "Amethyst"],
    collectionSlug: "natural-lava-bracelet",
  },
  {
    id: "sagittarius",
    symbol: "Sag",
    name: "Sagittarius",
    dateRange: "22 November - 21 December",
    rulingPlanet: "Jupiter",
    element: "Fire",
    description:
      "Inspired by expansion, inquiry, and wide horizons, Sagittarius is often historically connected to freedom of movement and philosophical outlook.",
    strengths: ["Optimism", "Vision", "Adventure"],
    challenges: ["Impulsiveness", "Bluntness", "Restlessness"],
    stones: ["Pyrite", "Tiger Eye", "Green Quartz"],
    collectionSlug: "natural-pyrite-bracelet",
  },
  {
    id: "capricorn",
    symbol: "Cap",
    name: "Capricorn",
    dateRange: "22 December - 19 January",
    rulingPlanet: "Saturn",
    element: "Earth",
    description:
      "Capricorn is traditionally associated with structure, ambition, and maturity, with symbolism that favors patience, responsibility, and long-term vision.",
    strengths: ["Endurance", "Discipline", "Ambition"],
    challenges: ["Severity", "Overwork", "Guardedness"],
    stones: ["Pyrite", "Hematite", "Lava Stone"],
    collectionSlug: "natural-pyrite-bracelet",
  },
  {
    id: "aquarius",
    symbol: "Aqu",
    name: "Aquarius",
    dateRange: "20 January - 18 February",
    rulingPlanet: "Saturn",
    element: "Air",
    description:
      "Historically connected to originality, ideas, and broader human perspective, Aquarius often symbolizes independent thinking and future-minded clarity.",
    strengths: ["Originality", "Perspective", "Independence"],
    challenges: ["Detachment", "Contrarian habits", "Distance"],
    stones: ["Hematite", "Amethyst", "Signature Blend"],
    collectionSlug: "natural-gemstone-bracelet",
  },
  {
    id: "pisces",
    symbol: "Pis",
    name: "Pisces",
    dateRange: "19 February - 20 March",
    rulingPlanet: "Jupiter",
    element: "Water",
    description:
      "Pisces is symbolically linked with imagination, reflection, and permeability, often interpreted through softness, intuition, and emotional range.",
    strengths: ["Empathy", "Imagination", "Sensitivity"],
    challenges: ["Escapism", "Blurred boundaries", "Indecision"],
    stones: ["Amethyst", "Green Quartz", "Signature Blend"],
    collectionSlug: "natural-amethyst-bracelet",
  },
];

const intentionCategories = [
  "Confidence",
  "Focus",
  "Growth",
  "Balance",
  "Prosperity",
  "Strength",
];

function scrollToSign(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function RashiPage() {
  const intentionLinks = useMemo(
    () =>
      intentionCategories
        .map((label) => ({
          label,
          collection: collections.find((item) => item.seeking.includes(label)),
        }))
        .filter(
          (
            item
          ): item is {
            label: string;
            collection: NonNullable<(typeof collections)[number]>;
          } => Boolean(item.collection)
        ),
    []
  );

  return (
    <SiteFrame>
      <section className="relative overflow-hidden border-b border-[#1b1b1b]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#141414_0%,#080808_46%,#050505_100%)]" />
        <div className="absolute inset-0 opacity-70">
          {Array.from({ length: 28 }).map((_, index) => (
            <span
              key={index}
              className="rashi-star absolute block rounded-full bg-[#d8c199]"
              style={{
                left: `${(index * 13) % 100}%`,
                top: `${(index * 17) % 100}%`,
                width: `${index % 3 === 0 ? 3 : 2}px`,
                height: `${index % 3 === 0 ? 3 : 2}px`,
                animationDelay: `${(index % 7) * 0.8}s`,
              }}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_bottom,transparent,rgba(5,5,5,0.95))]" />
        <div className="relative mx-auto flex min-h-[calc(100vh-134px)] max-w-7xl items-center px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-4xl">
            <div className="mb-8 flex items-center gap-4 text-[11px] uppercase tracking-[0.38em] text-[#c9a15d]">
              <span className="h-px w-16 bg-[#c9a15d]" />
              Rashi Editorial
            </div>
            <h1 className="max-w-4xl text-6xl leading-[0.9] tracking-[-0.05em] text-[#f5f1e8] md:text-8xl">
              The Sky Remembers.
            </h1>
            <div className="mt-8 max-w-3xl space-y-5 text-lg leading-9 text-[#b7b1a7] md:text-2xl md:leading-10">
              <p>
                Across Indian traditions, different natural stones have long been associated with different temperaments.
              </p>
              <p>At PASHAN these traditions are offered as inspiration—not certainty.</p>
            </div>
            <div className="mt-10">
              <button
                type="button"
                onClick={() => scrollToSign("zodiac-wheel")}
                className="inline-flex min-h-12 items-center justify-center border border-[#c9a15d] bg-[#c9a15d] px-6 text-[11px] font-medium uppercase tracking-[0.32em] text-[#050505] transition duration-500 hover:border-[#d7b06a] hover:bg-[#d7b06a]"
              >
                Explore Your Sign
              </button>
            </div>
          </div>
        </div>
      </section>

      <Section className="py-20 md:py-28">
        <div id="zodiac-wheel" className="mb-10 scroll-mt-28 text-center">
          <SectionLabel>Interactive Zodiac Wheel</SectionLabel>
          <h2 className="text-4xl text-[#f5f1e8] md:text-6xl">A circular index of traditional associations.</h2>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[#8f8f8f] md:text-lg">
            Select a sign to move directly to its editorial section. The language here is symbolic and historical, designed to guide exploration rather than prediction.
          </p>
        </div>

        <div className="hidden items-center justify-center lg:flex">
          <div className="relative h-[38rem] w-[38rem] rounded-full border border-[#3b2d17] bg-[#0b0b0b]">
            <div className="absolute inset-[10%] rounded-full border border-[#2a241c]" />
            <div className="absolute inset-[23%] rounded-full border border-[#1f1a15]" />
            <div className="absolute inset-1/2 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#3b2d17] bg-[#101010] text-center">
              <div className="text-[11px] uppercase tracking-[0.34em] text-[#c9a15d]">PASHAN</div>
              <div className="mt-3 max-w-[8rem] text-2xl leading-tight text-[#f5f1e8]">Rashi & Intention</div>
            </div>
            {zodiacSigns.map((sign, index) => {
              const angle = (index / zodiacSigns.length) * Math.PI * 2 - Math.PI / 2;
              const radius = 240;
              const left = 304 + Math.cos(angle) * radius;
              const top = 304 + Math.sin(angle) * radius;

              return (
                <button
                  key={sign.id}
                  type="button"
                  onClick={() => scrollToSign(sign.id)}
                  className="absolute flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#3b2d17] bg-[#0e0e0e] text-center transition duration-500 hover:scale-[1.04] hover:border-[#c9a15d] hover:text-[#d7b06a]"
                  style={{ left, top }}
                >
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#c9a15d]">{sign.symbol}</span>
                  <span className="mt-2 text-sm uppercase tracking-[0.24em] text-[#f5f1e8]">{sign.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:hidden">
          <div className="rashi-mobile-strip flex snap-x gap-3 overflow-x-auto pb-3">
            {zodiacSigns.map((sign) => (
              <button
                key={sign.id}
                type="button"
                onClick={() => scrollToSign(sign.id)}
                className="min-w-[9rem] snap-start border border-[#2a2a2a] bg-[#0b0b0b] px-5 py-4 text-left transition duration-500 hover:border-[#c9a15d]"
              >
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#c9a15d]">{sign.symbol}</div>
                <div className="mt-2 text-lg text-[#f5f1e8]">{sign.name}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.24em] text-[#8f8f8f]">{sign.element}</div>
              </button>
            ))}
          </div>
        </div>
      </Section>

      <Section className="space-y-10 pb-24 md:space-y-14 md:pb-32">
        {zodiacSigns.map((sign, index) => {
          const collection = getCollectionBySlug(sign.collectionSlug);

          if (!collection) {
            return null;
          }

          const image = (
            <LuxuryScene
              title={collection.productName}
              subtitle={collection.collectionName}
              metal={collection.palette.metal}
              bead={collection.palette.bead}
              stone={collection.palette.stone}
              surface={collection.palette.surface}
              className="min-h-[360px] md:min-h-[520px]"
            />
          );

          const content = (
            <div className="p-8 md:p-12 lg:p-14">
              <div className="flex flex-wrap items-center gap-4">
                <div className="border border-[#3b2d17] px-4 py-2 text-[11px] uppercase tracking-[0.34em] text-[#c9a15d]">
                  {sign.symbol}
                </div>
                <div className="text-[11px] uppercase tracking-[0.34em] text-[#8f8f8f]">{sign.dateRange}</div>
              </div>
              <h3 className="mt-6 text-4xl text-[#f5f1e8] md:text-5xl">{sign.name}</h3>
              <div className="mt-6 grid gap-4 border-y border-[#1b1b1b] py-6 md:grid-cols-2">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#8f8f8f]">Ruling planet</div>
                  <div className="mt-2 text-lg text-[#f5f1e8]">{sign.rulingPlanet}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#8f8f8f]">Element</div>
                  <div className="mt-2 text-lg text-[#f5f1e8]">{sign.element}</div>
                </div>
              </div>
              <p className="mt-6 max-w-2xl text-sm leading-8 text-[#8f8f8f] md:text-base">{sign.description}</p>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#c9a15d]">Strengths</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {sign.strengths.map((item) => (
                      <span key={item} className="border border-[#2a2a2a] px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-[#f5f1e8]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#c9a15d]">Challenges</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {sign.challenges.map((item) => (
                      <span key={item} className="border border-[#2a2a2a] px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-[#f5f1e8]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1fr]">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#c9a15d]">Traditionally associated stones</div>
                  <p className="mt-3 text-sm leading-7 text-[#8f8f8f]">{sign.stones.join(" . ")}</p>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#c9a15d]">Recommended PASHAN collection</div>
                  <p className="mt-3 text-sm leading-7 text-[#8f8f8f]">{collection.collectionName}</p>
                </div>
              </div>

              <div className="mt-10">
                <ButtonLink href={`/bracelets/${collection.slug}`}>Discover Collection</ButtonLink>
              </div>
            </div>
          );

          return (
            <section key={sign.id} id={sign.id} className="scroll-mt-28 overflow-hidden border border-[#1b1b1b] bg-[#0b0b0b]">
              <div className="grid lg:grid-cols-2">
                {index % 2 === 0 ? (
                  <>
                    {content}
                    {image}
                  </>
                ) : (
                  <>
                    {image}
                    {content}
                  </>
                )}
              </div>
            </section>
          );
        })}
      </Section>

      <Section className="pb-24 md:pb-32">
        <div className="grid gap-8 border border-[#1b1b1b] bg-[#101010] p-8 md:p-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionLabel>Context</SectionLabel>
            <h2 className="text-4xl text-[#f5f1e8] md:text-6xl">Why Stones Are Associated With Zodiac Signs</h2>
          </div>
          <div className="space-y-6 text-sm leading-8 text-[#8f8f8f] md:text-base">
            <p>
              Across Indian traditions, zodiac signs have often been used as a language for temperament, timing, and personal orientation. Over time, certain stones became symbolically linked with those readings through ritual use, visual qualities, and inherited cultural associations.
            </p>
            <p>
              PASHAN presents these relationships as editorial context rather than prediction. A stone may resonate because of its history, texture, or the quality it has traditionally represented - not because it guarantees a particular outcome.
            </p>
            <p>
              Intention remains personal. The sign may introduce an atmosphere, but meaning is created by the way an object is worn, remembered, and returned to in daily life.
            </p>
          </div>
        </div>
      </Section>

      <Section className="pb-24 md:pb-32">
        <div className="mb-10">
          <SectionLabel>Discover By Intention</SectionLabel>
          <h2 className="text-4xl text-[#f5f1e8] md:text-6xl">Choose the quality you want to carry.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {intentionLinks.map(({ label, collection }) => (
            <Link
              key={label}
              href={`/bracelets/${collection.slug}`}
              className="group border border-[#1b1b1b] bg-[#0b0b0b] p-7 transition duration-500 hover:border-[#c9a15d]"
            >
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">Intention</div>
              <div className="mt-4 text-3xl text-[#f5f1e8] transition duration-500 group-hover:text-[#d7b06a]">{label}</div>
              <p className="mt-4 text-sm leading-7 text-[#8f8f8f]">{collection.collectionName}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="pb-24 md:pb-32">
        <div className="border border-[#1b1b1b] bg-[#0b0b0b] px-8 py-16 text-center md:px-12 md:py-24">
          <div className="mx-auto max-w-4xl text-4xl leading-tight text-[#f5f1e8] md:text-7xl">
            The stars introduce you. Your choices define you.
          </div>
          <div className="mt-10 flex justify-center">
            <ButtonLink href="/collections">Browse Collections</ButtonLink>
          </div>
        </div>
      </Section>

      <style jsx>{`
        .rashi-star {
          animation: rashiPulse 6s ease-in-out infinite;
          opacity: 0.35;
        }

        .rashi-mobile-strip {
          scrollbar-width: none;
        }

        .rashi-mobile-strip::-webkit-scrollbar {
          display: none;
        }

        @keyframes rashiPulse {
          0%,
          100% {
            opacity: 0.18;
            transform: translateY(0px) scale(1);
          }
          50% {
            opacity: 0.58;
            transform: translateY(-5px) scale(1.08);
          }
        }
      `}</style>
    </SiteFrame>
  );
}
