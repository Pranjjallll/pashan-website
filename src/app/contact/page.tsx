import { PageIntro } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";

export default function ContactPage() {
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="Concierge"
        title="We Respond To Every Message Personally"
        text="For product guidance, gifting, custom sizing, editorial inquiries, or private assistance, contact the PASHAN concierge."
      />
      <div className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 md:px-10 md:pb-32 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="border border-[#1b1b1b] bg-[#0b0b0b] p-8 md:p-12">
          <div className="text-[11px] uppercase tracking-[0.32em] text-[#c9a15d]">Concierge Details</div>
          <div className="mt-8 space-y-6 text-sm leading-8 text-[#8f8f8f]">
            <p>care@pashan.house</p>
            <p>Mon to Sat . 10:00 to 19:00 IST</p>
            <p>Luxury gifting, order support, and product guidance are handled directly by the house.</p>
          </div>
        </div>
        <form className="grid gap-5 border border-[#1b1b1b] bg-[#101010] p-8 md:p-12">
          <input className="min-h-14 border border-[#1b1b1b] bg-[#0b0b0b] px-5 text-sm text-[#f5f1e8] outline-none transition focus:border-[#c9a15d]" placeholder="Name" />
          <input className="min-h-14 border border-[#1b1b1b] bg-[#0b0b0b] px-5 text-sm text-[#f5f1e8] outline-none transition focus:border-[#c9a15d]" placeholder="Email" />
          <input className="min-h-14 border border-[#1b1b1b] bg-[#0b0b0b] px-5 text-sm text-[#f5f1e8] outline-none transition focus:border-[#c9a15d]" placeholder="Subject" />
          <textarea className="min-h-[220px] border border-[#1b1b1b] bg-[#0b0b0b] px-5 py-4 text-sm text-[#f5f1e8] outline-none transition focus:border-[#c9a15d]" placeholder="Message" />
          <button type="submit" className="min-h-12 border border-[#c9a15d] bg-[#c9a15d] px-6 text-[11px] uppercase tracking-[0.32em] text-[#050505]">
            Send Message
          </button>
        </form>
      </div>
    </SiteFrame>
  );
}
