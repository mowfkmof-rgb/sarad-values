import { saveItemsAction } from "@/app/actions/settings";
import { SettingsForm } from "@/components/admin/SettingsForm";
import type { Item } from "@/content/assessments";
import { programs } from "@/content/programs";
import { requireUser } from "@/lib/auth";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

function ItemEditor({ it }: { it: Item }) {
  return (
    <div className="rounded-xl border border-ivory-200 p-3">
      <div className="flex items-center justify-between text-xs text-ink/60">
        <span dir="ltr">{it.id}</span>
        <label className="flex items-center gap-1">
          <input type="checkbox" name={`${it.id}.reverse`} defaultChecked={!!it.reverse} /> عبارة عكسية
        </label>
      </div>
      <label className="mt-2 block text-xs font-bold text-navy-900">
        نسخة ولي الأمر
        <textarea name={`${it.id}.parent`} defaultValue={it.parent} rows={2} className="mt-1 block w-full rounded-lg border border-ivory-200 bg-ivory p-2 text-sm font-normal" />
      </label>
      <label className="mt-2 block text-xs font-bold text-navy-900">
        نسخة الطفل
        <textarea name={`${it.id}.self`} defaultValue={it.self} rows={2} className="mt-1 block w-full rounded-lg border border-ivory-200 bg-ivory p-2 text-sm font-normal" />
      </label>
    </div>
  );
}

export default async function AdminItems() {
  await requireUser(["ADMIN"]);
  const s = await getSettings();
  return (
    <div className="space-y-10">
      <div>
        <h1 className="section-title">عبارات الاختبارات</h1>
        <p className="mt-2 text-ink/70">
          عدّل صياغة العبارات أو اجعلها عكسية. لا يمكن إضافة عبارات أو حذفها حتى تبقى النتائج قابلة للمقارنة.
        </p>
        <p className="mt-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
          تنبيه: تغيير عبارات مقياس القيم أثناء برنامج قائم يجعل المقارنة بين القبلي والبعدي غير دقيقة. عدّلها بين الدورات.
        </p>
      </div>

      <details className="card" open>
        <summary className="cursor-pointer text-xl font-bold text-navy-900">الاختبار التشخيصي (15 عبارة)</summary>
        <SettingsForm action={saveItemsAction} label="حفظ عبارات التشخيصي">
          <input type="hidden" name="set" value="diagnostic" />
          {programs.map((p) => (
            <div key={p.slug} className="mt-4">
              <h3 className="font-bold text-gold-700">{p.name}</h3>
              <div className="mt-2 grid gap-3 lg:grid-cols-2">
                {s.diagnosticItems[p.slug].map((it) => (
                  <ItemEditor key={it.id} it={it} />
                ))}
              </div>
            </div>
          ))}
        </SettingsForm>
      </details>

      <details className="card">
        <summary className="cursor-pointer text-xl font-bold text-navy-900">مقياس القيم (54 عبارة)</summary>
        <SettingsForm action={saveItemsAction} label="حفظ عبارات المقياس">
          <input type="hidden" name="set" value="scale" />
          {programs.map((p) => (
            <div key={p.slug} className="mt-4">
              <h3 className="text-lg font-bold text-gold-700">{p.name}</h3>
              {s.valueScale[p.slug].map((g) => (
                <div key={g.value} className="mt-3">
                  <h4 className="font-bold text-navy-900">{g.value}</h4>
                  <div className="mt-2 grid gap-3 lg:grid-cols-2">
                    {g.items.map((it) => (
                      <ItemEditor key={it.id} it={it} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </SettingsForm>
      </details>
    </div>
  );
}
