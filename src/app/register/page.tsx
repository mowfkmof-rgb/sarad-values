import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { RegisterForm } from "@/components/RegisterForm";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "التسجيل" };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ program?: string }> }) {
  const [{ program }, user] = await Promise.all([searchParams, currentUser()]);
  return (
    <>
      <PageHero
        title={user ? "سجّل طفلًا في برنامج" : "التسجيل"}
        subtitle="دقيقتان فقط. بعدها تحجز موعد المقابلة، ولا تدفع إلا بعد القبول."
      />
      <section className="px-4 py-12 md:py-16">
        <RegisterForm loggedIn={!!user} initialProgram={program} />
      </section>
    </>
  );
}
