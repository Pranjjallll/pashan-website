import { notFound } from "next/navigation";

import { PageIntro } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";
import { getJournalEntryBySlug, journalBodies, journalEntries } from "@/data/pashan";

export function generateStaticParams() {
  return journalEntries.map((entry) => ({ slug: entry.slug }));
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  const body = journalBodies[slug] || [];

  return (
    <SiteFrame>
      <PageIntro eyebrow={entry.category} title={entry.title} text={entry.excerpt} />
      <article className="mx-auto max-w-4xl px-6 pb-24 md:px-10 md:pb-32">
        <div className="border border-[#1b1b1b] bg-[#0b0b0b] p-8 md:p-12">
          <div className="space-y-7 text-base leading-8 text-[#8f8f8f] md:text-lg">
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </SiteFrame>
  );
}
