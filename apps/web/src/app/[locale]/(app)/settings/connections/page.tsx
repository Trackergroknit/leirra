// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { setRequestLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";

/**
 * The old "Data & connections" section: tokens and the AI-assistant setup are in Settings ›
 * Assistant and access (data checks, price history and connected sources in Maintenance).
 */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  redirect({ href: "/settings/assistant", locale });
}
