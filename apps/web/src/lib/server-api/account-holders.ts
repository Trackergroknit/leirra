// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { AccountHolder } from "@portfolio/api-client";
import { getServerApi, listAccountHoldersCached } from "./_shared";

export async function loadAccountHolders(): Promise<AccountHolder[]> {
  const api = await getServerApi();
  if (!api) return [];
  try {
    return await listAccountHoldersCached();
  } catch {
    return [];
  }
}
