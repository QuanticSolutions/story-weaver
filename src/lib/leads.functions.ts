import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * Website lead capture.
 * Visitors are not signed in and the `leads` table is staff-only (RLS),
 * so leads are written here on the server with the service-role client.
 * Every lead also creates a CRM notification so sales staff see it right away.
 */

const leadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().default(""),
  services: z.array(z.string().trim().min(1).max(80)).max(10).default([]),
  message: z.string().trim().max(4000).optional().default(""),
  source: z.enum(["Website Form", "Get Published Wizard"]).default("Website Form"),
  /** Honeypot: real visitors never fill this hidden field. */
  website: z.string().max(0).optional(),
});

export type LeadInput = z.input<typeof leadSchema>;

async function requestMeta() {
  try {
    const { getRequestHeader } = await import("@tanstack/react-start/server");
    const ip =
      getRequestHeader("cf-connecting-ip") ||
      getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ||
      getRequestHeader("x-real-ip") ||
      "0.0.0.0";
    const place = [
      getRequestHeader("cf-ipcity"),
      getRequestHeader("cf-region"),
      getRequestHeader("cf-ipcountry"),
    ]
      .filter(Boolean)
      .join(", ");
    return { ip, location: place || "Unknown" };
  } catch {
    return { ip: "0.0.0.0", location: "Unknown" };
  }
}

export const submitWebsiteLead = createServerFn({ method: "POST" })
  .validator((d: unknown) => leadSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin: db } = await import("@/integrations/supabase/client.server");
    const meta = await requestMeta();

    const id = `LEAD-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
    const createdAtText = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const { error } = await db.from("leads").insert({
      id,
      name: data.name,
      email: data.email,
      phone: data.phone || "",
      source: data.source,
      service_interest: data.services,
      status: "New Lead",
      assigned_to: null,
      notes: data.message,
      created_at_text: createdAtText,
      last_contact: null,
      ip_address: meta.ip,
      location: meta.location,
      chat_history: [],
    });
    if (error) {
      console.error("[leads] insert failed", error);
      throw new Error("We couldn't send your request. Please call or try again.");
    }

    await db.from("crm_notifications").insert({
      type: "new_lead",
      message: `New lead submitted: ${data.name} (${data.source})`,
      link: `/crm/leads/${id}`,
      target_roles: ["admin", "salesperson", "project_manager"],
    });

    return { ok: true as const, id };
  });
