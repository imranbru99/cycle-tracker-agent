import Link from "next/link";
import { redirect } from "next/navigation";
import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { RegisterForm } from "@/components/forms";
import { getSessionUser } from "@/server/session";

export const metadata = { title: "Register" };

export default async function RegisterPage() {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");
  return (
    <div className="wrap" style={{ maxWidth: "36rem", paddingBottom: "3rem" }}>
      <PageIntro
        kicker="Register"
        title="Open a personal margin"
        lede="A new account is a member account. You can log your own start dates. The next window will be an estimate, not advice."
      />
      <Disclaimer />
      <RegisterForm />
      <p>
        Already have a book? <Link href="/login">Sign in</Link>
      </p>
    </div>
  );
}
