import { pricing } from "@/content/programs";

export type DiscountReason = "SIBLING" | "TWO_PROGRAMS";

/** Another application by the same parent that is already paid (used to decide the discount). */
export type OtherPaid = { childId: string; programSlug: string };

export type Quote = {
  subtotalHalalas: number;
  discountPercent: number;
  discountReason: DiscountReason | null;
  discountHalalas: number;
  vatPercent: number;
  vatHalalas: number;
  amountHalalas: number;
};

export const sarToHalalas = (sar: number) => Math.round(sar * 100);
export const halalasToSar = (h: number) => h / 100;

/**
 * Price for one application.
 * - Two programs: the same child already has a paid application in another program → 15%.
 * - Sibling: another child of the same parent already has a paid application → 10%.
 * Discounts do not stack: the larger one applies. Listed prices exclude VAT;
 * VAT is added only when it is switched on (SARAD is not VAT-registered yet).
 */
export function quote(
  app: { childId: string; programSlug: string },
  otherPaid: OtherPaid[],
  cfg = pricing,
): Quote {
  const subtotal = sarToHalalas(cfg.pricePerProgramSar);
  const others = otherPaid.filter((o) => !(o.childId === app.childId && o.programSlug === app.programSlug));
  const twoPrograms = others.some((o) => o.childId === app.childId);
  const sibling = others.some((o) => o.childId !== app.childId);

  let discountPercent = 0;
  let discountReason: DiscountReason | null = null;
  if (twoPrograms && cfg.twoProgramsDiscountPercent >= (sibling ? cfg.siblingDiscountPercent : 0)) {
    discountPercent = cfg.twoProgramsDiscountPercent;
    discountReason = "TWO_PROGRAMS";
  } else if (sibling) {
    discountPercent = cfg.siblingDiscountPercent;
    discountReason = "SIBLING";
  }

  const discount = Math.round((subtotal * discountPercent) / 100);
  const vatPercent = cfg.vatEnabled ? cfg.vatPercent : 0;
  const vat = Math.round(((subtotal - discount) * vatPercent) / 100);
  return {
    subtotalHalalas: subtotal,
    discountPercent,
    discountReason,
    discountHalalas: discount,
    vatPercent,
    vatHalalas: vat,
    amountHalalas: subtotal - discount + vat,
  };
}

export const discountLabel: Record<DiscountReason, string> = {
  SIBLING: "خصم الإخوة",
  TWO_PROGRAMS: "خصم البرنامج الثاني",
};
