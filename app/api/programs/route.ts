import { NextResponse } from "next/server";
import { parseRecord, siteBaseUrl, siteAuthHeaders, SITE_FIELDS, type SiteProgram } from "../../../lib/site-programs";

export const dynamic = "force-dynamic";

const BASE_ID = "app3A5kJwYqxMLOgh";
const TABLE_NAME = "YSWS Programs";

export interface AirtableProgram {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  iconUrl: string | null;
  hcb: string | null;
  websiteUrl: string | null;
  site: SiteProgram | null;
}

export async function GET() {
  const apiKey = process.env.AIRTABLE_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "AIRTABLE_API_KEY is not set" },
      { status: 500 }
    );
  }

  const params = new URLSearchParams();
  params.set("filterByFormula", "AND(NOT({Start Date}=''), NOT({End Date}=''))");
  params.append("fields[]", "Name");
  params.append("fields[]", "Start Date");
  params.append("fields[]", "End Date");
  params.append("fields[]", "Icon – CDN Link");
  params.append("fields[]", "HCB");
  params.append("fields[]", "Website URL");
  params.append("sort[0][field]", "End Date");
  params.append("sort[0][direction]", "asc");

  const siteKey = process.env.HACK_CLUB_SITE_AIRTABLE_KEY;

  const [ywswRes, siteData] = await Promise.all([
    fetch(
      `https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(TABLE_NAME)}?${params}`,
      { headers: { Authorization: `Bearer ${apiKey}` }, next: { revalidate: 300 } }
    ),
    siteKey
      ? fetch(
          `${siteBaseUrl()}?${SITE_FIELDS.map((f) => `fields[]=${encodeURIComponent(f)}`).join("&")}`,
          { headers: siteAuthHeaders(siteKey), cache: "no-store" }
        )
          .then((r) => (r.ok ? r.json() : { records: [] }))
          .catch(() => ({ records: [] }))
      : Promise.resolve({ records: [] }),
  ]);

  if (!ywswRes.ok) {
    return NextResponse.json(
      { error: `Airtable error ${ywswRes.status}`, detail: await ywswRes.text() },
      { status: ywswRes.status }
    );
  }

  const ywswData = await ywswRes.json();

  // Build name → site customization map
  const siteMap = new Map(
    ((siteData as { records: unknown[] }).records ?? []).map((r) => {
      const parsed = parseRecord(r as Parameters<typeof parseRecord>[0]);
      return [parsed.programName, parsed] as const;
    })
  );

  const programs: AirtableProgram[] = (ywswData.records ?? []).map(
    (r: { id: string; fields: Record<string, string> }) => {
      const name = r.fields["Name"] ?? "Unnamed";
      const s = siteMap.get(name) ?? null;
      return {
        id: r.id,
        name,
        startDate: r.fields["Start Date"],
        endDate: r.fields["End Date"],
        iconUrl: r.fields["Icon – CDN Link"] ?? null,
        hcb: r.fields["HCB"] ?? null,
        websiteUrl: r.fields["Website URL"] ?? null,
        site: s,
      };
    }
  );

  return NextResponse.json(programs);
}
