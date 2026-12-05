import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="About"
        title="A margin, not a clinic chart"
        lede="Cycle Margin is a private date book. It exists so a person can see the days between the start dates they logged."
      />
      <Disclaimer />
      <p>
        The rose rule down the side of the mark is the margin: a narrow place to write a date. Warm gray is the paper.
        Nothing in the palette is meant to look like a medical device.
      </p>
      <p>
        An account holds start dates. Each date may carry a short note, such as “marked this the morning it began” or
        “left blank on purpose.” The note is a reminder. It is not a symptom inventory.
      </p>
      <p>
        Staff at a shared install can help keep the book, publish the journal, and run the estimate job. They cannot
        edit role permissions and they cannot delete accounts. Those two actions stay with an admin, and the server
        checks the role name before either one runs.
      </p>
      <p>
        Cycle Margin is written and maintained by Imran Ahmed. Questions about the software go to me@imrandev.bd. The
        public repository is https://github.com/imranbru99.
      </p>
    </div>
  );
}
