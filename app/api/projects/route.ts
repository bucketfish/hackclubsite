import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BASE_ID = "appsbFEoTS7vN2zeB";
const TABLE = "Projects";

export interface AirtableProject {
  id: string;
  projectName: string;
  person: string;
  age: string | null;
  country: string | null;
  playableUrl: string | null;
  codeUrl: string | null;
  imageUrl: string | null;
  programName: string | null;
}

export async function GET() {
  const apiKey = process.env.HACK_CLUB_SITE_AIRTABLE_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "HACK_CLUB_SITE_AIRTABLE_KEY not set" }, { status: 500 });
  }

  const records: AirtableProject[] = [];
  let offset: string | undefined;

  do {
    const params = new URLSearchParams();
    params.append("fields[]", "Project Name");
    params.append("fields[]", "Person");
    params.append("fields[]", "Age");
    params.append("fields[]", "Country");
    params.append("fields[]", "Playable URL");
    params.append("fields[]", "Code URL");
    params.append("fields[]", "Image");
    params.append("fields[]", "Program Name");
    if (offset) params.set("offset", offset);

    const res = await fetch(
      `https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(TABLE)}?${params}`,
      { headers: { Authorization: `Bearer ${apiKey}` } }
    );

    if (!res.ok) {
      return NextResponse.json({ error: "Airtable fetch failed" }, { status: 502 });
    }

    const data = await res.json();
    offset = data.offset;

    for (const r of data.records ?? []) {
      const f = r.fields;
      if (!f["Project Name"]) continue;
      const img = Array.isArray(f["Image"]) ? f["Image"][0] : null;
      records.push({
        id: r.id,
        projectName: f["Project Name"],
        person: f["Person"] ?? "Unknown",
        age: f["Age"] ?? null,
        country: f["Country"] ?? null,
        playableUrl: f["Playable URL"] ?? null,
        codeUrl: f["Code URL"] ?? null,
        imageUrl: img?.thumbnails?.large?.url ?? img?.url ?? null,
        programName: f["Program Name"] ?? null,
      });
    }
  } while (offset);

  return NextResponse.json(records);
}
