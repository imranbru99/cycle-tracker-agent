import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "How to log" };

export default function GuidePage() {
  return (
    <div className="prose">
      <PageIntro
        kicker="How to log"
        title="Write the date, then stop"
        lede="A start date is the day you want the margin to remember. You do not type a cycle length."
      />
      <Disclaimer />
      <ol>
        <li>Open Log a start.</li>
        <li>Pick the calendar day. Dates in the future are refused.</li>
        <li>Add a note if you want a reminder. Leave it empty if you do not.</li>
        <li>Save. A CYCLE_ESTIMATE job is queued for that account.</li>
        <li>When the studio runs the queue, measured lengths and the estimate are filed if estimateEnabled is on.</li>
      </ol>
      <p>
        To correct a day, open the start and edit it. To remove a day, tick the confirm box on that start. Either change
        queues the job again so the gaps can be rebuilt.
      </p>
      <p>
        Read the next window as an estimate. Do not read it as fertility advice, and do not read a long or short gap as a
        diagnosis. This book does not offer treatment.
      </p>
    </div>
  );
}
