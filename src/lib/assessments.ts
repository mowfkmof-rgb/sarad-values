import "server-only";
import type { Application, Assessment, Child } from "@prisma/client";
import type { ProgramSlug } from "@/content/programs";
import { db } from "@/lib/db";
import { ageOn, versionForAge } from "@/lib/scoring";

export type NextTest =
  | { kind: "PRE" | "POST"; version: "PARENT" | "SELF"; age: number }
  | { kind: null; reason: "not_paid" | "no_consent" | "age" | "waiting_post" | "done" };

const birth = (d: Date) => new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());

/** Which test (if any) this application should take now, and in which version. */
export async function nextTestFor(app: Application & { child: Child; assessments: Assessment[] }): Promise<NextTest> {
  if (app.status !== "PAID") return { kind: null, reason: "not_paid" };
  const consent = await db.consent.findFirst({ where: { childId: app.childId, type: "ASSESSMENTS", withdrawnAt: null } });
  if (!consent) return { kind: null, reason: "no_consent" };
  const pre = app.assessments.find((a) => a.kind === "PRE");
  const post = app.assessments.find((a) => a.kind === "POST");
  const age = ageOn(birth(app.child.birthDate), new Date());
  if (!pre) {
    const v = versionForAge(age);
    if (!v) return { kind: null, reason: "age" };
    return { kind: "PRE", version: v === "self" ? "SELF" : "PARENT", age };
  }
  if (post) return { kind: null, reason: "done" };
  if (!app.postOpenedAt) return { kind: null, reason: "waiting_post" };
  return { kind: "POST", version: pre.version, age }; // version is locked at the pre-test
}

export const isProgram = (s: string): s is ProgramSlug => ["waei", "tamkeen", "ittizan"].includes(s);
