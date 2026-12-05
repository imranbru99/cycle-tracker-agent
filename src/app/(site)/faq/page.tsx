import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "FAQ" };

const ITEMS = [
  {
    q: "Is the next window a fertility prediction?",
    a: "No. It is the average of the last three cycle lengths, labeled an estimate. Cycle Margin does not give fertility advice.",
  },
  {
    q: "Does a long or short gap mean something is wrong?",
    a: "The book does not say. A gap is only the number of days between two dates you logged. It is not a diagnosis and it is not a prompt for treatment.",
  },
  {
    q: "What if I have logged only one start?",
    a: "There is no cycle length yet. The estimate appears after a second start creates the first gap.",
  },
  {
    q: "What if I have only two gaps?",
    a: "The estimate averages those two and says that fewer than three gaps were on record.",
  },
  {
    q: "What does estimateEnabled do?",
    a: "When the flag is off, CYCLE_ESTIMATE records a skip. It does not write cycle stats and it does not remove the ones already filed. The window page still shows the live math from the dates.",
  },
  {
    q: "Can staff delete my account or change roles?",
    a: "No. Those actions check that the signed-in role is admin. Staff can edit start dates, run jobs, and manage the journal.",
  },
  {
    q: "Are notes required?",
    a: "No. A start date can be saved with an empty note.",
  },
];

export default function FaqPage() {
  return (
    <div className="wrap">
      <PageIntro kicker="FAQ" title="Plain answers about the margin" lede="If a question is about care, this book is the wrong place. It only counts dates." />
      <Disclaimer />
      {ITEMS.map((item) => (
        <section className="panel" key={item.q} style={{ marginBottom: "0.8rem" }}>
          <h2>{item.q}</h2>
          <p>{item.a}</p>
        </section>
      ))}
    </div>
  );
}
