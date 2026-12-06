import "server-only";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

/** Loads an application for its report/certificate: the parent who owns it, or staff. */
export async function loadForReport(id: string) {
  const user = await requireUser();
  const app = await db.application.findUnique({ where: { id }, include: { child: { include: { parent: true } }, assessments: true } });
  if (!app) notFound();
  const staff = user.role === "ADMIN" || user.role === "STAFF";
  if (!staff && app.child.parentId !== user.id) notFound();
  return { app, staff };
}
