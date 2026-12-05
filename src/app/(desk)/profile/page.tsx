import { PageIntro, SavedNote } from "@/components/bits";
import { ProfileForm } from "@/components/forms";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Profile" };

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div>
      <PageIntro kicker="Profile" title={user.name} lede={`${user.email} · ${user.role}`} />
      <SavedNote flag={one(query.saved)} text="Profile saved." />
      <ProfileForm name={user.name} phone={user.phone} address={user.address} notifyOnEstimate={user.notifyOnEstimate} />
    </div>
  );
}
