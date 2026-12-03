import type { AdminSession } from "./session";

export function isAdminSession(
  session: AdminSession | null,
): session is AdminSession {
  return session?.role === "admin";
}
