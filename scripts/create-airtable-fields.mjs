// Run with: node scripts/create-airtable-fields.mjs
import { readFileSync } from "fs";
import { resolve } from "path";

const env = readFileSync(resolve(process.cwd(), ".env.local"), "utf-8");
const key = env.match(/HACK_CLUB_SITE_AIRTABLE_KEY=(.+)/)?.[1]?.trim();
if (!key) { console.error("HACK_CLUB_SITE_AIRTABLE_KEY not found in .env.local"); process.exit(1); }

const BASE_ID = "appsbFEoTS7vN2zeB";
const TABLE_ID = "tblf6XD4ez3CZgLWm";
const url = `https://api.airtable.com/v0/meta/bases/${BASE_ID}/tables/${TABLE_ID}/fields`;
const headers = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };

const fields = [
  { name: "Logo", type: "multipleAttachments" },
  { name: "BG Image", type: "multipleAttachments" },
  { name: "Button Text", type: "singleLineText" },
  { name: "Button Color", type: "singleLineText" },
  { name: "Button Border Radius", type: "number", options: { precision: 0 } },
  { name: "Slack Channel", type: "singleLineText" },
  {
    name: "Project Types", type: "multipleSelects",
    options: { choices: [
      { name: "Electronics" }, { name: "Websites" }, { name: "Software" },
      { name: "Game Dev" }, { name: "CAD" }, { name: "Other" },
    ]},
  },
  {
    name: "Format", type: "singleSelect",
    options: { choices: [
      { name: "In-Person Only" }, { name: "Online Only" }, { name: "Both" },
    ]},
  },
  { name: "In-Person Date", type: "singleLineText" },
  { name: "Logo Size", type: "number", options: { precision: 0 } },
  { name: "Button Border Width", type: "number", options: { precision: 0 } },
  { name: "Button Border Color", type: "singleLineText" },
  { name: "Additional Requirements", type: "singleLineText" },
];

for (const field of fields) {
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(field),
  });
  const data = await res.json();
  if (res.ok) {
    console.log(`✓ Created "${field.name}" → ${data.id}`);
  } else if (data.error?.type === "DUPLICATE_FIELD_NAME") {
    console.log(`· Skipped "${field.name}" (already exists)`);
  } else {
    console.error(`✗ Failed "${field.name}":`, JSON.stringify(data));
  }
}
