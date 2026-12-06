import { formatSar } from "@/content/settings";
import { discountLabel, type DiscountReason } from "@/lib/pricing";

type P = {
  subtotalHalalas: number;
  discountHalalas: number;
  discountReason: string | null;
  vatPercent: number;
  vatHalalas: number;
  amountHalalas: number;
};

const sar = (h: number) => formatSar(h / 100);

export function PriceBreakdown({ p }: { p: P }) {
  return (
    <dl className="space-y-2 text-base">
      <div className="flex justify-between gap-4">
        <dt className="text-ink/75">رسوم البرنامج</dt>
        <dd className="tabular-nums">{sar(p.subtotalHalalas)}</dd>
      </div>
      {p.discountHalalas > 0 ? (
        <div className="flex justify-between gap-4 text-green-800">
          <dt>{p.discountReason ? discountLabel[p.discountReason as DiscountReason] : "خصم"}</dt>
          <dd className="tabular-nums">− {sar(p.discountHalalas)}</dd>
        </div>
      ) : null}
      {p.vatPercent > 0 ? (
        <div className="flex justify-between gap-4">
          <dt className="text-ink/75">ضريبة القيمة المضافة ({p.vatPercent}%)</dt>
          <dd className="tabular-nums">{sar(p.vatHalalas)}</dd>
        </div>
      ) : null}
      <div className="flex justify-between gap-4 border-t border-ivory-200 pt-3 text-lg font-bold text-navy-900">
        <dt>الإجمالي</dt>
        <dd className="tabular-nums">{sar(p.amountHalalas)}</dd>
      </div>
    </dl>
  );
}
