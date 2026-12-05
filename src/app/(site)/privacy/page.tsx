import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="Privacy"
        title="What this install stores"
        lede="Cycle Margin keeps account details, start dates, optional notes, and the cycle stats the job files."
      />
      <Disclaimer />
      <p>
        An account stores a name, email, password hash, optional phone and address, a role, and whether you want a notice
        when an estimate is filed. Start dates store the calendar day and the note you typed. Cycle stats store the
        measured lengths and the estimate. Audit rows record who changed what.
      </p>
      <p>
        Session cookies are httpOnly and last seven days. Staff who can read every margin can see start dates on a shared
        install. A member account sees only its own dates. CSV export of every margin requires the export permission.
      </p>
      <p>
        Contact messages are stored so the studio can reply. Do not put medical history in a message. This page describes
        the software on this install. It is not a clinical privacy notice for a care provider.
      </p>
    </div>
  );
}
