import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Glossary" };

const TERMS = [
  ["Start date", "The calendar day a person logs as the beginning of a period. One start per person per day."],
  ["Note", "Optional text beside a start date. It is a reminder, not a symptom score."],
  ["Gap", "The stretch from one start date to the next start date for the same person."],
  ["Cycle length", "The number of calendar days in a gap. Stored as lengthDays on a measured cycle stat."],
  ["Next window", "The latest start date plus the rounded average of the last three cycle lengths."],
  ["Estimate", "The label on the next window. A cycle stat with estimate set to true is this figure, not a measured gap."],
  ["Last three", "The three most recent measured lengths. If fewer exist, every length on record is used and the page says so."],
  ["CYCLE_ESTIMATE", "The job that files measured lengths and the estimate row when estimateEnabled is on."],
  ["estimateEnabled", "A setting. Off means the job skips and does not write or remove cycle stats."],
];

export default function GlossaryPage() {
  return (
    <div className="wrap">
      <PageIntro kicker="Glossary" title="Words the margin uses" lede="These words describe dates and arithmetic. They are not clinical terms." />
      <Disclaimer />
      <dl className="card-grid">
        {TERMS.map(([term, meaning]) => (
          <div className="card" key={term}>
            <dt>
              <strong>{term}</strong>
            </dt>
            <dd>{meaning}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
