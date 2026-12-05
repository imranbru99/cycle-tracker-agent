import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Gap rule" };

export default function MethodPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="Gap rule"
        title="Cycle length is days between starts"
        lede="Nothing else is added. The next window is only an average of those lengths."
      />
      <Disclaimer />
      <h2>A measured length</h2>
      <p>
        Sort one person’s start dates from earliest to latest. The cycle length between a date and the next date is the
        number of calendar days from the first to the second. A start on 2 October and the next start on 30 October is a
        length of 28 days. The same calendar day cannot be logged twice for one person.
      </p>
      <h2>The next-window estimate</h2>
      <p>
        Take the last three measured lengths. If fewer than three exist, take every length on record. Add them and divide
        by how many you used. Round that mean to the nearest whole day. A remainder of .5 rounds away from zero, so 28.5
        becomes 29. Add the rounded number of days to the latest start date. That future date is the next window.
      </p>
      <p>
        The window is labeled an estimate on the page, in the filed cycle stat, and in the notice. It is not a diagnosis.
        It is not fertility advice. Cycle Margin does not describe a length as healthy, irregular, or in need of care,
        and it does not suggest treatment.
      </p>
      <h2>What the job files</h2>
      <p>
        When <code>estimateEnabled</code> is on, CYCLE_ESTIMATE replaces that person’s cycle stats with one measured row
        per gap and, when at least one gap exists, one estimate row. The estimate row stores the rounded length, the
        window date, and how many gaps were averaged. When the flag is off, the job writes nothing and deletes nothing.
      </p>
    </div>
  );
}
