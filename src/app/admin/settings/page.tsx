import { saveContactAction, savePricingAction, saveProgramRunsAction, saveThresholdsAction } from "@/app/actions/settings";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { programs } from "@/content/programs";
import { currentUser } from "@/lib/auth";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

function Input({ label, name, defaultValue, type = "text", hint, dir }: { label: string; name: string; defaultValue: string | number; type?: string; hint?: string; dir?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-navy-900">{label}</span>
      <input name={name} type={type} defaultValue={defaultValue} dir={dir} step="any" className="mt-1 block w-full rounded-xl border border-ivory-200 bg-ivory px-3 py-2" />
      {hint ? <span className="mt-1 block text-xs text-ink/55">{hint}</span> : null}
    </label>
  );
}

export default async function AdminSettings() {
  const me = await currentUser();
  const isAdmin = me?.role === "ADMIN";
  const s = await getSettings();

  return (
    <div className="space-y-10">
      <div>
        <h1 className="section-title">الإعدادات</h1>
        <p className="mt-2 text-ink/70">كل تعديل هنا يظهر في الموقع فورًا، دون أي برمجة.</p>
      </div>

      <section className="card">
        <h2 className="text-xl font-bold text-navy-900">البرامج: المقاعد والمواعيد</h2>
        <SettingsForm action={saveProgramRunsAction}>
          <div className="mt-4 grid gap-6 lg:grid-cols-3">
            {programs.map((p) => {
              const r = s.programRuns[p.slug];
              return (
                <fieldset key={p.slug} className="space-y-3 rounded-2xl border border-ivory-200 p-4">
                  <legend className="px-2 font-bold text-gold-700">{p.name}</legend>
                  <Input label="عدد المقاعد" name={`${p.slug}.seats`} type="number" defaultValue={r.seats} hint="0 = بلا حد. عند الامتلاء يتوقف الدفع." />
                  <Input label="تاريخ البداية" name={`${p.slug}.startDate`} defaultValue={r.startDate} hint="مثال: الأحد 10 يناير 2027" />
                  <Input label="الأيام والوقت" name={`${p.slug}.schedule`} defaultValue={r.schedule} hint="مثال: كل سبت 4 إلى 6 مساءً" />
                  <Input label="المكان" name={`${p.slug}.location`} defaultValue={r.location} />
                </fieldset>
              );
            })}
          </div>
        </SettingsForm>
      </section>

      {isAdmin ? (
        <>
          <section className="card">
            <h2 className="text-xl font-bold text-navy-900">الرسوم والخصومات والضريبة</h2>
            <SettingsForm action={savePricingAction}>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Input label="رسوم البرنامج (ريال)" name="pricePerProgramSar" type="number" defaultValue={s.pricing.pricePerProgramSar} />
                <Input label="باقة البرامج الثلاثة (ريال)" name="threeProgramsBundleSar" type="number" defaultValue={s.pricing.threeProgramsBundleSar} hint="0 = بلا باقة" />
                <Input label="خصم الإخوة %" name="siblingDiscountPercent" type="number" defaultValue={s.pricing.siblingDiscountPercent} />
                <Input label="خصم البرنامج الثاني %" name="twoProgramsDiscountPercent" type="number" defaultValue={s.pricing.twoProgramsDiscountPercent} />
                <Input label="نسبة الضريبة %" name="vatPercent" type="number" defaultValue={s.pricing.vatPercent} />
              </div>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="vatEnabled" defaultChecked={s.pricing.vatEnabled} className="h-5 w-5" />
                <span>تفعيل ضريبة القيمة المضافة (فقط بعد التسجيل في هيئة الزكاة ومراجعة متطلبات الفوترة الإلكترونية)</span>
              </label>
              <p className="text-xs text-ink/55">الباقة تُطبَّق عند دفع البرنامج الثالث لنفس الطفل. الخصومات لا تُجمع، ويُطبَّق الأكبر. السعر الجديد يُطبَّق على عمليات الدفع القادمة فقط.</p>
            </SettingsForm>
          </section>

          <section className="card">
            <h2 className="text-xl font-bold text-navy-900">حدود التصحيح</h2>
            <SettingsForm action={saveThresholdsAction}>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Input label="يحتاج دعمًا: أقل من" name="needsSupportBelow" type="number" defaultValue={s.thresholds.needsSupportBelow} />
                <Input label="جيد: من" name="goodFrom" type="number" defaultValue={s.thresholds.goodFrom} />
                <Input label="هامش التعادل (التشخيصي)" name="tieMargin" type="number" defaultValue={s.thresholds.tieMargin} />
                <Input label="الكل منخفض: أقل من" name="allLowBelow" type="number" defaultValue={s.thresholds.allLowBelow} />
              </div>
              <p className="text-xs text-ink/55">الأعمار (8 إلى 16، والطفل يجيب من 12) ثابتة لأنها جزء من سياسة البرنامج.</p>
            </SettingsForm>
          </section>

          <section className="card">
            <h2 className="text-xl font-bold text-navy-900">بيانات التواصل</h2>
            <SettingsForm action={saveContactAction}>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Input label="المدينة" name="city" defaultValue={s.contact.city} />
                <Input label="واتساب" name="whatsapp" defaultValue={s.contact.whatsapp} dir="ltr" hint="بالصيغة 9665XXXXXXXX" />
                <Input label="الهاتف" name="phone" defaultValue={s.contact.phone} dir="ltr" />
                <Input label="البريد" name="email" defaultValue={s.contact.email} dir="ltr" />
                <Input label="إنستغرام" name="instagram" defaultValue={s.contact.instagram} dir="ltr" hint="اسم الحساب بدون @" />
              </div>
            </SettingsForm>
          </section>
        </>
      ) : (
        <p className="text-sm text-ink/60">الرسوم والتصحيح والتواصل يعدّلها المدير فقط.</p>
      )}
    </div>
  );
}
