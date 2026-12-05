import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="Terms"
        title="How to use this margin"
        lede="You may log your own start dates. You may not treat the estimate as a diagnosis or as fertility advice."
      />
      <Disclaimer />
      <p>
        Cycle Margin provides a date book and an arithmetic estimate. You are responsible for the dates you enter. The
        software does not check them against a clinic record. A wrong date changes the gaps and therefore the average.
      </p>
      <p>
        Staff accounts must not delete users or edit roles. Attempting those actions is refused. Do not share a password.
        Do not use the contact form to request treatment.
      </p>
      <p>
        The journal, tiers, and quotes are content for this install. They can be edited in the studio. They do not create
        a duty of care.
      </p>
    </div>
  );
}
