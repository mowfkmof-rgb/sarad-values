"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { currentUser, endSession, hashPassword, startSession, verifyPassword } from "@/lib/auth";
import {
  CONSENT_TEXT_VERSION,
  childSchema,
  firstErrors,
  keepValues,
  parentSchema,
  parseDiagnostic,
  type FormState,
} from "@/lib/validation";

function toDate(v: string) {
  const [y, m, d] = v.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** Registration: creates the parent account (if not logged in), the child, consents and the application. */
export async function registerAction(_prev: FormState, form: FormData): Promise<FormState> {
  const data = Object.fromEntries(form.entries()) as Record<string, string>;
  const user = await currentUser();

  const child = childSchema.safeParse(data);
  const parent = user ? null : parentSchema.safeParse(data);
  const fieldErrors = {
    ...(parent && !parent.success ? firstErrors(parent.error) : {}),
    ...(!child.success ? firstErrors(child.error) : {}),
  };
  const values = keepValues(form);
  if (Object.keys(fieldErrors).length || !child.success) return { fieldErrors, values };

  let parentId = user?.id;
  if (!user && parent?.success) {
    const exists = await db.user.findUnique({ where: { email: parent.data.email } });
    if (exists) return { fieldErrors: { email: "هذا البريد مسجّل من قبل. سجّل الدخول ثم أضف طفلك." }, values };
    const created = await db.user.create({
      data: {
        name: parent.data.parentName,
        email: parent.data.email,
        phone: parent.data.phone,
        passwordHash: await hashPassword(parent.data.password),
      },
    });
    parentId = created.id;
  }
  if (!parentId) return { error: "حدث خطأ، حاول مرة أخرى." };

  const c = child.data;
  await db.$transaction(async (tx) => {
    const ch = await tx.child.create({
      data: { parentId: parentId!, firstName: c.childFirstName, birthDate: toDate(c.birthDate), gender: c.gender },
    });
    await tx.consent.createMany({
      data: [
        { childId: ch.id, parentId: parentId!, type: "ASSESSMENTS", textVersion: CONSENT_TEXT_VERSION },
        { childId: ch.id, parentId: parentId!, type: "DATA_PROCESSING", textVersion: CONSENT_TEXT_VERSION },
      ],
    });
    await tx.application.create({
      data: { childId: ch.id, programSlug: c.programSlug, diagnostic: parseDiagnostic(c.diagnostic) },
    });
  });

  if (!user) await startSession(parentId);
  redirect("/account?registered=1");
}

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("اكتب بريدًا إلكترونيًا صحيحًا."),
  password: z.string().min(1, "اكتب كلمة المرور."),
});

export async function loginAction(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(form.entries()));
  if (!parsed.success) return { fieldErrors: firstErrors(parsed.error), values: keepValues(form) };
  const user = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return { error: "البريد أو كلمة المرور غير صحيحة.", values: keepValues(form) };
  }
  await startSession(user.id);
  redirect(user.role === "PARENT" ? "/account" : "/admin");
}

export async function logoutAction() {
  await endSession();
  redirect("/");
}
