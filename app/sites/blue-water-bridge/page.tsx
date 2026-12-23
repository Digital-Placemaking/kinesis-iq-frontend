import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowRight, LogOut } from "lucide-react";
import { LoginForm } from "@/app/ward/[wardId]/login/LoginForm";
import { logoutAction } from "@/app/ward/[wardId]/actions";
import { authedFetch, getSession } from "@/lib/councillor/api";
import { COUNCILLOR_API_URL, TOKEN_COOKIE } from "@/lib/councillor/config";
import { BRIDGE_PATH, canViewBridge, dashboardPath } from "@/lib/councillor/ward-context";
import { DEFAULT_WARD } from "@/lib/councillor/wards";

export const metadata = { title: "Blue Water Bridge · KinesisIQ" };

const site = "blue_water_bridge";
const names: Record<string, string> = {
  border_operations_hourly: "Border operations",
  toll_transaction: "Toll transactions",
  toll_volume_report: "Reported traffic volumes",
  camera_frame_observation: "Camera observations",
  camera_zone_observation: "Camera zones",
  camera_alert: "Camera alerts",
};
type Catalog = {
  streams: { domain: string; source: string; latest_event: string }[];
  measures: { key: string; domain: string }[];
};

function timestamp(iso: string) {
  return new Intl.DateTimeFormat("en-CA", {
    dateStyle: "medium", timeStyle: "short", timeZone: "America/Toronto",
  }).format(new Date(iso));
}

async function traffic(token: string, latest: string) {
  const end = new Date(latest);
  end.setUTCMinutes(0, 0, 0);
  end.setUTCHours(end.getUTCHours() + 1);
  const start = new Date(end.getTime() - 86400000);
  const response = await fetch(COUNCILLOR_API_URL + "/v1/query", {
    method: "POST", cache: "no-store", signal: AbortSignal.timeout(50000),
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ site_id: site, start, end, measures: [{ key: "bwb_total_border_volume" }] }),
  });
  if (!response.ok) return null;
  const data = await response.json();
  const result = data.measures?.[0];
  if (data.site_id !== site || result?.measure_key !== "bwb_total_border_volume" ||
      !result.value || result.coverage_status === "unavailable") return null;
  return { start, end, value: result.value, coverage: result.coverage_status };
}

export default async function BridgePage() {
  const session = await getSession();
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  if (!session || !token) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-950 p-6 text-white">
        <div className="w-full max-w-sm">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">KinesisIQ</p>
          <h1 className="mb-7 mt-2 text-3xl font-semibold">Blue Water Bridge</h1>
          <LoginForm />
        </div>
      </main>
    );
  }
  if (!canViewBridge(session)) redirect(dashboardPath(session, DEFAULT_WARD));
  const catalog = await authedFetch<Catalog>("/v1/catalog?site_id=" + site, token).catch(() => null);
  const streams = catalog?.streams.filter(s => s.source === "bwb") ?? [];
  const border = streams.find(s => s.domain === "border_operations_hourly");
  const volume = border && catalog?.measures.some(m => m.key === "bwb_total_border_volume")
    ? await traffic(token, border.latest_event).catch(() => null) : null;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <span className="font-semibold tracking-tight">Kinesis<span className="text-amber-400">IQ</span></span>
          <form action={logoutAction}>
            <input type="hidden" name="site" value={site} />
            <button className="flex items-center gap-2 text-sm"><LogOut size={16} /> Sign out</button>
          </form>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-6 py-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Site operations</p>
        <h1 className="mb-8 mt-2 text-3xl font-semibold tracking-tight">Blue Water Bridge</h1>
        {volume ? (
          <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold">Reported vehicle volume</h2>
            <p className="mt-1 text-sm text-slate-600">
              {timestamp(volume.start.toISOString())} – {timestamp(volume.end.toISOString())} ET
              {volume.coverage === "partial" && " · Partial coverage"}
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {[["CBSA", "Canada-bound"], ["CBP", "US-bound"]].map(([agency, label]) => (
                <div key={agency}>
                  <p className="text-sm text-slate-600">{label} · {agency}</p>
                  <p className="mt-1 text-3xl font-semibold tabular-nums">
                    {typeof volume.value[agency] === "number" ? volume.value[agency].toLocaleString("en-CA") : "Unavailable"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : border && <p className="mb-6 text-slate-600">Traffic totals are unavailable for the latest day.</p>}
        <h2 className="mb-3 text-lg font-semibold">Latest observations</h2>
        {streams.length ? (
          <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-5">
            {streams.map(s => (
              <li className="flex flex-wrap items-center justify-between gap-2 py-4" key={s.domain}>
                <span className="font-medium">{names[s.domain] ?? s.domain}</span>
                <time className="text-sm text-slate-600" dateTime={s.latest_event}>{timestamp(s.latest_event)} ET</time>
              </li>
            ))}
          </ul>
        ) : <p>{catalog ? "No bridge observations are available yet." : "Bridge data could not be loaded."}</p>}
        <a href={BRIDGE_PATH} className="mt-6 inline-flex items-center gap-1 text-sm font-medium">
          Refresh data <ArrowRight size={15} />
        </a>
      </section>
    </main>
  );
}
