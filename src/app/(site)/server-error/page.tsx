import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "If a page fails" };

export default function ServerErrorInfoPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="If a page fails"
        title="A failed view does not change your dates"
        lede="This is a help page. It is not an error response, and it does not replace the dates already saved."
      />
      <p>
        If a save fails, the start dates stay as they were. You can return to the margin and try the same date again.
        A queued CYCLE_ESTIMATE job runs only after a successful save, or when someone in the studio runs the queue.
      </p>
      <p>
        Nothing shown after a failure is a diagnosis, fertility advice, or treatment. If you need care, contact a
        clinician. For a software fault, write to me@imrandev.bd.
      </p>
      <p>
        <Link className="btn btn-rose" href="/">
          Front page
        </Link>
      </p>
    </div>
  );
}
