import { CartView } from "@/components/pashan/cart-view";
import { PageIntro } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";

export default function CartPage() {
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="Bag"
        title="A refined checkout, guided by the house."
        text="PASHAN treats every order as a luxury purchase. Review your selected bracelet and continue through the concierge."
      />
      <div className="mx-auto max-w-7xl px-6 pb-24 md:px-10 md:pb-32">
        <CartView />
      </div>
    </SiteFrame>
  );
}
