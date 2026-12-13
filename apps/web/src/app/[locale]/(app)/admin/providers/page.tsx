// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { setRequestLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";

/** The old /admin/providers page now lives in /admin/market (one Admin page, phone sub-pages). */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  redirect({ href: "/admin/market", locale });
}
