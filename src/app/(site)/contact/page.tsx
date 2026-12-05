import { PageIntro, SavedNote } from "@/components/bits";
import { Disclaimer } from "@/components/disclaimer";
import { ContactForm } from "@/components/forms";
import { one } from "@/lib/format";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export const metadata = { title: "Contact" };

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [user, brand, query] = await Promise.all([getSessionUser(), publicBrand(), searchParams]);
  return (
    <div className="wrap">
      <PageIntro
        kicker="Contact"
        title="Write to the margin desk"
        lede="Use this form for questions about the software. Do not send medical history. Cycle Margin cannot answer questions about treatment."
      />
      <Disclaimer />
      <SavedNote flag={one(query.saved)} text="The message is in the studio inbox." />
      <div className="split">
        <ContactForm name={user?.name || ""} email={user?.email || ""} />
        <aside className="panel">
          <h2>People</h2>
          <p>
            Software: Imran Ahmed
            <br />
            <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>
            <br />
            <a href="https://github.com/imranbru99">github.com/imranbru99</a>
          </p>
          <p>
            This install: {brand.supportEmail}
            <br />
            {brand.companyName}
          </p>
        </aside>
      </div>
    </div>
  );
}
