import Link from "next/link";
import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { LoginForm } from "@/components/forms";
import { one } from "@/lib/format";
import { safeNext } from "@/lib/validators";
import { getSessionUser } from "@/server/session";

export const metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");
  const query = await searchParams;
  const next = safeNext(one(query.next));
  return (
    <div className="wrap" style={{ maxWidth: "36rem", paddingBottom: "3rem" }}>
      <PageIntro kicker="Sign in" title="Open your margin" lede="Use the email and password for this install." />
      <LoginForm next={next} />
      <p>
        New here? <Link href="/register">Open a margin</Link>
      </p>
    </div>
  );
}
