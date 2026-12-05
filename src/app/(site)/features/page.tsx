import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "The margin" };

export default function FeaturesPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="The margin"
        title="What the book actually keeps"
        lede="Dates, optional notes, measured lengths, and one estimate. The rest of the install is there so a small studio can run the book."
      />
      <Disclaimer />
      <div className="card-grid">
        <article className="card">
          <h2>Start dates</h2>
          <p>One row per person per day. Future dates are refused. A note can be empty.</p>
        </article>
        <article className="card">
          <h2>Cycle stats</h2>
          <p>Measured rows store lengthDays. The estimate row stores the averaged length and is marked estimate.</p>
        </article>
        <article className="card">
          <h2>Calendar</h2>
          <p>Logged days are filled. The estimated window, when one exists, is drawn with a dashed edge and the word estimate.</p>
        </article>
        <article className="card">
          <h2>Last three</h2>
          <p>A page that shows only the gaps that feed the average, so the arithmetic is visible.</p>
        </article>
        <article className="card">
          <h2>CSV</h2>
          <p>Download your start dates, or the filed cycle stats. Studio seats can export every margin.</p>
        </article>
        <article className="card">
          <h2>Roles</h2>
          <p>Admin, staff, and member. Staff cannot edit roles or delete users, even if a form is forced.</p>
        </article>
      </div>
    </div>
  );
}
