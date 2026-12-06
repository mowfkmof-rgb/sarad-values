import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "الاختبار التشخيصي" };

export default function DiagnosticPage() {
  return <ComingSoon title="الاختبار التشخيصي" text="الاختبار التشخيصي قيد التجهيز، وسيكون متاحًا هنا قريبًا." />;
}
