"use client";

import { useState } from "react";

import { LuxuryScene } from "@/components/pashan/luxury-scene";
import { Collection } from "@/data/pashan";

export function ProductGallery({ collection }: { collection: Collection }) {
  const [active, setActive] = useState(0);
  const views = [
    { title: "House Signature", subtitle: "Primary View" },
    { title: "Detail Composition", subtitle: "Stone Surface" },
    { title: "Packaging Study", subtitle: "Presentation" },
  ];

  return (
    <div className="space-y-4">
      <LuxuryScene
        title={views[active].title}
        subtitle={views[active].subtitle}
        metal={collection.palette.metal}
        bead={collection.palette.bead}
        stone={collection.palette.stone}
        surface={collection.palette.surface}
        tall
      />
      <div className="grid grid-cols-3 gap-3">
        {views.map((view, index) => (
          <button
            key={view.title}
            type="button"
            onClick={() => setActive(index)}
            className={`border p-2 transition duration-500 ${
              active === index
                ? "border-[#c9a15d] bg-[#111111]"
                : "border-[#1b1b1b] bg-[#0b0b0b] hover:border-[#4a4a4a]"
            }`}
          >
            <LuxuryScene
              title={view.title}
              subtitle={view.subtitle}
              metal={collection.palette.metal}
              bead={collection.palette.bead}
              stone={collection.palette.stone}
              surface={collection.palette.surface}
              className="min-h-[160px]"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
