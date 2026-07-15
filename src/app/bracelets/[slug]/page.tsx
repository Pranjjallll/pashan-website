import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductGallery } from "@/components/pashan/product-gallery";
import { SiteFrame } from "@/components/pashan/site-frame";
import { collections, getCollectionBySlug } from "@/data/pashan";

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  return (
    <SiteFrame>
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-14 md:px-10 md:pb-32 md:pt-18 lg:grid-cols-[1.05fr_0.95fr]">
        <ProductGallery collection={collection} />
        <div className="space-y-8">
          <div className="border-b border-[#1b1b1b] pb-8">
            <div className="text-[11px] uppercase tracking-[0.34em] text-[#c9a15d]">{collection.collectionName}</div>
            <h1 className="mt-4 text-5xl leading-tight text-[#f5f1e8] md:text-6xl">{collection.productName}</h1>
            <div className="mt-6 flex items-center justify-between gap-6">
              <div className="text-2xl text-[#f5f1e8]">{collection.price}</div>
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#8f8f8f]">Handcrafted natural stone bracelet</div>
            </div>
            <p className="mt-6 text-base leading-8 text-[#8f8f8f]">{collection.shortDescription}</p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href={`/cart?add=${collection.slug}`}
              className="flex min-h-12 flex-1 items-center justify-center border border-[#c9a15d] bg-[#c9a15d] px-6 text-[11px] uppercase tracking-[0.32em] text-[#050505] transition duration-500 hover:bg-[#d7b06a]"
            >
              Add to Cart
            </Link>
            <Link
              href="/contact"
              className="flex min-h-12 flex-1 items-center justify-center border border-[#2a2a2a] px-6 text-[11px] uppercase tracking-[0.32em] text-[#f5f1e8] transition duration-500 hover:border-[#c9a15d] hover:text-[#d7b06a]"
            >
              Buy Now
            </Link>
          </div>

          <div className="grid gap-6 border border-[#1b1b1b] bg-[#0b0b0b] p-7 md:p-8">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Stone Story</div>
              <p className="mt-3 text-sm leading-7 text-[#8f8f8f]">{collection.stoneStory}</p>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Craftsmanship</div>
              <p className="mt-3 text-sm leading-7 text-[#8f8f8f]">{collection.craftsmanship}</p>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Authenticity Details</div>
              <p className="mt-3 text-sm leading-7 text-[#8f8f8f]">{collection.authenticity}</p>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Shipping</div>
              <p className="mt-3 text-sm leading-7 text-[#8f8f8f]">{collection.shipping}</p>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Care Guide</div>
              <p className="mt-3 text-sm leading-7 text-[#8f8f8f]">{collection.care}</p>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#c9a15d]">Ritual Context</div>
              <p className="mt-3 text-sm leading-7 text-[#8f8f8f]">{collection.ritual}</p>
            </div>
          </div>
        </div>
      </div>
    </SiteFrame>
  );
}
