import { FinderQuiz } from "@/components/pashan/finder-quiz";
import { PageIntro } from "@/components/pashan/primitives";
import { SiteFrame } from "@/components/pashan/site-frame";

export default function FinderPage() {
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="Stone Finder"
        title="Find Your Bracelet"
        text="A quiet questionnaire designed to help you navigate the house through the quality you are seeking more of right now."
      />
      <div className="mx-auto max-w-7xl px-6 pb-24 md:px-10 md:pb-32">
        <FinderQuiz />
      </div>
    </SiteFrame>
  );
}
