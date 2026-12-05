import { PageIntro, SavedNote } from "@/components/bits";
import { PasswordForm } from "@/components/forms";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Preferences" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div>
      <PageIntro
        kicker="Preferences"
        title="Password and notices"
        lede={
          user.notifyOnEstimate
            ? "Estimate notices are on. You can turn them off from the profile page."
            : "Estimate notices are off. The window page still shows the live estimate."
        }
      />
      <SavedNote flag={one(query.saved)} text="Password updated." />
      <PasswordForm />
      <p className="muted">The estimateEnabled flag is a studio setting. Members do not toggle it here.</p>
    </div>
  );
}
