"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";
import { Field, FormError, SubmitButton } from "./form";

export function LoginForm() {
  const [state, action] = useActionState(loginAction, undefined);
  const fe = state?.fieldErrors ?? {};
  return (
    <form action={action} className="card mx-auto max-w-md space-y-5">
      <Field label="البريد الإلكتروني" name="email" defaultValue={state?.values?.email} type="email" dir="ltr" autoComplete="email" required error={fe.email} />
      <Field label="كلمة المرور" name="password" type="password" autoComplete="current-password" required error={fe.password} />
      <FormError error={state?.error} />
      <SubmitButton>دخول</SubmitButton>
      <p className="text-center text-sm text-ink/60">
        ليس لديك حساب؟{" "}
        <Link href="/diagnostic" className="font-bold text-gold-700 underline">
          ابدأ بالاختبار التشخيصي
        </Link>{" "}
        أو{" "}
        <Link href="/register" className="font-bold text-gold-700 underline">
          سجّل مباشرة
        </Link>
      </p>
    </form>
  );
}
