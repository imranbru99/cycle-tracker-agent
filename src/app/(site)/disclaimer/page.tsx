import { PageIntro } from "@/components/bits";
import { DISCLAIMER } from "@/lib/copy";

export const metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="Disclaimer"
        title="An estimate stays an estimate"
        lede="Read this before you treat a window date as anything other than an average of dates you typed."
      />
      <aside className="disclaimer" role="note">
        <strong>Not a diagnosis and not fertility advice.</strong>
        <p>{DISCLAIMER}</p>
      </aside>
      <p>
        Cycle Margin does not diagnose a condition. It does not tell you whether a cycle length is typical. It does not
        estimate ovulation, a fertile window, conception, or contraception. It does not recommend medication, supplements,
        or any other treatment. If you want medical care, speak with a clinician. This book will not do that work.
      </p>
      <p>
        The next-window figure is the average of the last three gaps between period start dates, or of fewer gaps when
        three do not exist yet, rounded to a whole day. The label on that figure is “estimate.” A filed cycle stat with
        the estimate flag set is the same arithmetic, stored by the CYCLE_ESTIMATE job.
      </p>
      <p>
        Turning <code>estimateEnabled</code> off stops the job from writing or removing those rows. It does not turn the
        live arithmetic into advice, and it does not hide the disclaimer.
      </p>
    </div>
  );
}
