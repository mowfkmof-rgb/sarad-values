import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "دخول" };

export default function LoginPage() {
  return <ComingSoon title="حساب ولي الأمر" text="حساب ولي الأمر قيد التجهيز، وسيكون متاحًا هنا قريبًا." />;
}
