import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "How it works" };

export default function HowItWorksPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="How it works"
        title="Four steps, then a labeled average"
        lede="You log dates. The book measures gaps. A job files the average of the last three when the flag is on."
      />
      <Disclaimer />
      <ol>
        <li>Create an account and open the margin.</li>
        <li>Log a period start date. Add a note only if you want one.</li>
        <li>Log the next start when it happens. The days between those two dates are the cycle length.</li>
        <li>
          CYCLE_ESTIMATE files each measured length and one next-window row. The window is the average of the last three
          lengths, rounded to a whole day.
        </li>
      </ol>
      <p>
        With a single start there is no gap, so there is no estimate. With two starts there is one gap, and the estimate
        uses that one gap while saying fewer than three were available. With three or more gaps, only the latest three
        enter the average.
      </p>
      <p>
        The <code>estimateEnabled</code> setting controls the job. When it is off, the job records a skip and leaves
        existing cycle stats untouched. The next-window page still shows the live arithmetic from the dates, and it still
        calls that figure an estimate.
      </p>
      <p>
        <Link href="/method">Read the gap rule in full</Link>
      </p>
    </div>
  );
}
