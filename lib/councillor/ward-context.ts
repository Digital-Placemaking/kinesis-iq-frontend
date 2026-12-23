import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CouncillorSession } from "./types";
import { isWardEnabled, parseWard, wardPath, type Ward } from "./wards";

export type WardParams = Promise<{ wardId: string }>;

/**
 * Resolve the ward from route params. Unknown *and* not-yet-enabled wards 404
 * here — before any session check or API call — and app/ward/[wardId]/not-found
 * explains which case it was.
 */
export async function resolveWard(params: WardParams): Promise<Ward> {
  const { wardId } = await params;
  const ward = parseWard(wardId);
  if (!ward || !isWardEnabled(ward)) notFound();
  return ward;
}

/**
 * Build a page's `generateMetadata` from a title function, so every ward page
 * gets a ward-aware <title> without repeating the params plumbing:
 *
 *   export const generateMetadata = wardMetadata((w) => `Hotspots · ${w.label}`);
 */
export function wardMetadata<P extends { wardId: string } = { wardId: string }>(
  title: (ward: Ward, params: P) => string
) {
  return async ({ params }: { params: Promise<P> }): Promise<Metadata> => {
    const resolved = await params;
    const ward = await resolveWard(params);
    return { title: title(ward, resolved) };
  };
}

export const BRIDGE_PATH = "/sites/blue-water-bridge";

export function canViewBridge(session: CouncillorSession): boolean {
  return session.dataset_scope === "real" && (
    (session.access_scope === "site" && session.role === "staff" &&
      session.assigned_site === "blue_water_bridge" && session.assigned_ward === null) ||
    (session.access_scope === "global" && session.role === "internal")
  );
}

/** A site account must never fall through to a default ward. */
export function dashboardPath(session: CouncillorSession, requested: Ward): string {
  if (session.access_scope === "site" && canViewBridge(session)) return BRIDGE_PATH;
  if (session.access_scope === "ward") {
    const assigned = parseWard(session.assigned_ward);
    if (assigned) return wardPath(assigned);
  }
  if (["city", "global", "sandbox"].includes(session.access_scope)) return wardPath(requested);
  notFound();
}

export function canViewWard(session: CouncillorSession, ward: Ward): boolean {
  return dashboardPath(session, ward) === wardPath(ward);
}
