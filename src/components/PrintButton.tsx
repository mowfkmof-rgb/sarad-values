"use client";

export function PrintButton({ label = "طباعة / حفظ PDF" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn-navy px-5 py-2 print:hidden">
      {label}
    </button>
  );
}
