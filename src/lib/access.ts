import type { User } from "@supabase/supabase-js";

export function getConfiguredAdminEmail(): string {
  return "marketrisedigital254@gmail.com";
}

export function isAdminUser(user: Pick<User, "email"> | null | undefined): boolean {
  const adminEmail = getConfiguredAdminEmail();
  const userEmail = user?.email?.trim().toLowerCase() ?? "";
  return Boolean(adminEmail && userEmail && userEmail === adminEmail);
}
