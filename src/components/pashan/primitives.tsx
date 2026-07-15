import Link from "next/link";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageIntro({
  eyebrow,
  title,
  text,
  actions,
}: {
  eyebrow: string;
  title: string;
  text: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-14 pt-18 md:px-10 md:pb-20 md:pt-24">
      <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.38em] text-[#c9a15d]">
        <span className="h-px w-14 bg-[#c9a15d]" />
        {eyebrow}
      </div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <h1 className="max-w-4xl text-5xl leading-[0.95] font-medium tracking-[-0.04em] text-[#f5f1e8] md:text-7xl">
          {title}
        </h1>
        <div className="space-y-6">
          <p className="max-w-xl text-base leading-8 text-[#8f8f8f] md:text-lg">
            {text}
          </p>
          {actions}
        </div>
      </div>
    </div>
  );
}

export function Section({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <section className={cn("mx-auto max-w-7xl px-6 md:px-10", className)}>{children}</section>;
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 text-[11px] uppercase tracking-[0.38em] text-[#c9a15d]">
      {children}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  secondary,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center border px-6 text-[11px] font-medium uppercase tracking-[0.32em] transition duration-500",
        secondary
          ? "border-[#2a2a2a] bg-transparent text-[#f5f1e8] hover:border-[#c9a15d] hover:text-[#d7b06a]"
          : "border-[#c9a15d] bg-[#c9a15d] text-[#050505] hover:border-[#d7b06a] hover:bg-[#d7b06a]"
      )}
    >
      {children}
    </Link>
  );
}
