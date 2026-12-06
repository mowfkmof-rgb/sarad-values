import { describe, expect, it } from "vitest";
import { quote } from "@/lib/pricing";

const cfg = { pricePerProgramSar: 1800, threeProgramsBundleSar: 0, siblingDiscountPercent: 10, twoProgramsDiscountPercent: 15, vatEnabled: false, vatPercent: 15 };
const app = { childId: "c1", programSlug: "waei" };

describe("quote", () => {
  it("charges the full price in halalas with no other paid applications", () => {
    const q = quote(app, [], cfg);
    expect(q).toMatchObject({ subtotalHalalas: 180000, discountHalalas: 0, vatHalalas: 0, amountHalalas: 180000, discountReason: null });
  });
  it("gives 15% when the same child already paid for another program", () => {
    const q = quote(app, [{ childId: "c1", programSlug: "tamkeen" }], cfg);
    expect(q).toMatchObject({ discountReason: "TWO_PROGRAMS", discountHalalas: 27000, amountHalalas: 153000 });
  });
  it("gives 10% when a sibling already paid", () => {
    const q = quote(app, [{ childId: "c2", programSlug: "waei" }], cfg);
    expect(q).toMatchObject({ discountReason: "SIBLING", discountHalalas: 18000, amountHalalas: 162000 });
  });
  it("does not stack discounts: the larger applies", () => {
    const q = quote(app, [{ childId: "c2", programSlug: "waei" }, { childId: "c1", programSlug: "ittizan" }], cfg);
    expect(q).toMatchObject({ discountReason: "TWO_PROGRAMS", amountHalalas: 153000 });
  });
  it("ignores a paid application for the same child and program", () => {
    expect(quote(app, [{ childId: "c1", programSlug: "waei" }], cfg).discountHalalas).toBe(0);
  });
  it("adds VAT after the discount when enabled", () => {
    const q = quote(app, [{ childId: "c2", programSlug: "waei" }], { ...cfg, vatEnabled: true });
    expect(q).toMatchObject({ vatPercent: 15, vatHalalas: 24300, amountHalalas: 186300 });
  });

  it("bundle: third program of the same child completes 750 (300+300+150)", () => {
    const b = { pricePerProgramSar: 300, threeProgramsBundleSar: 750, siblingDiscountPercent: 0, twoProgramsDiscountPercent: 0, vatEnabled: false, vatPercent: 15 };
    expect(quote(app, [], b).amountHalalas).toBe(30000);
    expect(quote(app, [{ childId: "c1", programSlug: "tamkeen" }], b).amountHalalas).toBe(30000);
    const q = quote(app, [{ childId: "c1", programSlug: "tamkeen" }, { childId: "c1", programSlug: "ittizan" }], b);
    expect(q).toMatchObject({ discountReason: "BUNDLE", discountHalalas: 15000, amountHalalas: 15000 });
    expect(quote(app, [{ childId: "c2", programSlug: "tamkeen" }, { childId: "c2", programSlug: "ittizan" }], b).amountHalalas).toBe(30000);
  });
});
