import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "التسجيل" };

export default function RegisterPage() {
  return <ComingSoon title="التسجيل" text="صفحة التسجيل قيد التجهيز، وستكون متاحة هنا قريبًا." />;
}
