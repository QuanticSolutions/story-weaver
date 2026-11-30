import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { CRMRole, CRMUser } from "@/data/crmData";

const STAFF_ROLES: CRMRole[] = ["admin", "project_manager", "salesperson", "production"];

/**
 * Real CRM staff, loaded from Supabase (profiles + user_roles).
 * RLS lets any signed-in staff member read all profiles and roles.
 * A user with several roles is listed once, under their highest role.
 */
async function fetchStaffUsers(): Promise<CRMUser[]> {
  const [{ data: roles, error: rErr }, { data: profiles, error: pErr }] = await Promise.all([
    supabase.from("user_roles").select("user_id, role"),
    supabase.from("profiles").select("*"),
  ]);
  if (rErr) throw rErr;
  if (pErr) throw pErr;

  const bestRole = new Map<string, CRMRole>();
  for (const r of (roles || []) as { user_id: string; role: CRMRole }[]) {
    if (!STAFF_ROLES.includes(r.role)) continue;
    const cur = bestRole.get(r.user_id);
    if (!cur || STAFF_ROLES.indexOf(r.role) < STAFF_ROLES.indexOf(cur)) bestRole.set(r.user_id, r.role);
  }

  return (profiles || [])
    .filter((p) => bestRole.has(p.id))
    .map((p) => {
      const name = p.name || p.email || "Unnamed";
      const initials = name
        .split(/\s+/)
        .map((w: string) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      return {
        id: p.id,
        name,
        email: p.email || "",
        password: "",
        role: bestRole.get(p.id)!,
        avatar: p.avatar && p.avatar.length <= 3 ? p.avatar : initials,
        phone: p.phone || "",
        department: p.department || "",
        joinedDate: p.joined_date || "",
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

let cache: Promise<CRMUser[]> | null = null;

export function useStaffUsers() {
  const [staff, setStaff] = useState<CRMUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);
  useEffect(() => {
    let alive = true;
    if (!cache) cache = fetchStaffUsers().catch((e) => { cache = null; throw e; });
    cache
      .then((rows) => { if (alive) setStaff(rows); })
      .catch((e) => { if (alive) setError(e); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);
  return { staff, loading, error };
}
