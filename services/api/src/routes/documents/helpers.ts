// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Multipart } from "@fastify/multipart";

export function fieldValue(entry: Multipart | Multipart[] | undefined): string | undefined {
  const f = Array.isArray(entry) ? entry[0] : entry;
  if (!f || f.type !== "field") return undefined;
  return f.value == null ? undefined : String(f.value);
}
