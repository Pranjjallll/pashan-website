"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { getCollectionBySlug } from "@/data/pashan";

export function CartView() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("add") || "";
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return (
      <div className="border border-[#1b1b1b] bg-[#0b0b0b] p-10 text-center">
        <div className="text-[11px] uppercase tracking-[0.34em] text-[#c9a15d]">Bag</div>
        <h2 className="mt-4 text-4xl text-[#f5f1e8]">Your bag is currently empty.</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#8f8f8f]">
          Explore the house collections and add a bracelet to continue to a concierge-led checkout journey.
        </p>
        <Link
          href="/collections"
          className="mt-8 inline-flex border border-[#c9a15d] bg-[#c9a15d] px-6 py-4 text-[11px] uppercase tracking-[0.32em] text-[#050505]"
        >
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
      <div className="border border-[#1b1b1b] bg-[#0b0b0b] p-8 md:p-10">
        <div className="text-[11px] uppercase tracking-[0.34em] text-[#c9a15d]">Selected Piece</div>
        <div className="mt-4 text-4xl text-[#f5f1e8]">{collection.productName}</div>
        <div className="mt-2 text-sm uppercase tracking-[0.28em] text-[#8f8f8f]">{collection.collectionName}</div>
        <div className="mt-6 border-t border-[#1b1b1b] pt-6 text-sm leading-7 text-[#8f8f8f]">
          <p>{collection.shortDescription}</p>
          <p className="mt-4">{collection.authenticity}</p>
        </div>
      </div>
      <div className="border border-[#1b1b1b] bg-[#101010] p-8 md:p-10">
        <div className="flex items-center justify-between border-b border-[#1b1b1b] pb-5">
          <span className="text-[11px] uppercase tracking-[0.32em] text-[#8f8f8f]">Total</span>
          <span className="text-2xl text-[#f5f1e8]">{collection.price}</span>
        </div>
        <div className="space-y-4 py-6 text-sm leading-7 text-[#8f8f8f]">
          <p>Signature luxury packaging</p>
          <p>Authenticity card included</p>
          <p>Complimentary Ganga Jal symbolic offering</p>
        </div>
        <Link
          href="/contact"
          className="flex min-h-12 items-center justify-center border border-[#c9a15d] bg-[#c9a15d] px-6 text-[11px] uppercase tracking-[0.32em] text-[#050505]"
        >
          Continue With Concierge
        </Link>
      </div>
    </div>
  );
}
