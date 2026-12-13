// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"use client";

import type { ApiToken } from "@portfolio/api-client";
import { ApiTokensManager } from "@/components/api-tokens-manager";
import { useApiClient } from "@/lib/api";

/** Client wrapper: binds the session-aware api-client to the token manager. */
export function ApiTokens({
  initialTokens,
  children,
}: {
  initialTokens: ApiToken[];
  children?: React.ReactNode;
}) {
  const api = useApiClient();
  return (
    <ApiTokensManager client={api} initialTokens={initialTokens}>
      {children}
    </ApiTokensManager>
  );
}
