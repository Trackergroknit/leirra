// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { redirect } from "next/navigation";

/** A person's settings moved to their Accounts page. */
export default async function SettingsHolderRedirect({
  params,
}: {
  params: Promise<{ locale: string; holderId: string }>;
}) {
  const { locale, holderId } = await params;
  redirect(`/${locale}/accounts/holder/${encodeURIComponent(holderId)}?from=settings`);
}
