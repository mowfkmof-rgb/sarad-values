import { db } from "@/lib/db";
import { programName, statusInfo } from "@/lib/format";
import { PROGRAM_ORDER } from "@/lib/scoring";
import type { ApplicationStatus } from "@prisma/client";

export default async function AdminHome() {
  const grouped = await db.application.groupBy({ by: ["programSlug", "status"], _count: true });
  const statuses = Object.keys(statusInfo) as ApplicationStatus[];
  const count = (p: string, s: ApplicationStatus) =>
    grouped.find((g) => g.programSlug === p && g.status === s)?._count ?? 0;
  const parents = await db.user.count({ where: { role: "PARENT" } });

  return (
    <div>
      <h1 className="section-title">نظرة عامة</h1>
      <p className="mt-2 text-ink/70">عدد حسابات أولياء الأمور: {parents}</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse rounded-2xl bg-white text-sm shadow-sm">
          <thead>
            <tr className="bg-navy-900 text-ivory">
              <th className="p-3 text-right">البرنامج</th>
              {statuses.map((s) => (
                <th key={s} className="p-3 text-right font-semibold">
                  {statusInfo[s].label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROGRAM_ORDER.map((p) => (
              <tr key={p} className="border-t border-ivory-200">
                <td className="p-3 font-bold">{programName(p)}</td>
                {statuses.map((s) => (
                  <td key={s} className="p-3 tabular-nums">
                    {count(p, s)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
