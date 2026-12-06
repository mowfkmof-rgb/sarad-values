import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { LoginForm } from "@/components/LoginForm";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "دخول" };

export default async function LoginPage() {
  const user = await currentUser();
  if (user) redirect(user.role === "PARENT" ? "/account" : "/admin");
  return (
    <>
      <PageHero title="دخول حساب ولي الأمر" />
      <section className="px-4 py-12 md:py-16">
        <LoginForm />
      </section>
    </>
  );
}
