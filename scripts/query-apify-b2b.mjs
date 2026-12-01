#!/usr/bin/env node
/**
 * Minimal Node 22+ client calling IntelliFin B2B Apify Actors synchronously.
 * Usage:
 *   APIFY_TOKEN=apify_api_... node scripts/query-apify-b2b.mjs sec
 *   APIFY_TOKEN=apify_api_... node scripts/query-apify-b2b.mjs permits
 *   APIFY_TOKEN=apify_api_... node scripts/query-apify-b2b.mjs texas
 */
const TARGETS = {
  permits: {
    actor: "intellifin-data~us-building-permits-mcp",
    input: { cities: ["nyc", "chicago", "austin", "sf"], commercialOnly: true, minEstimatedCostUsd: 100000, maxItems: 5 },
  },
  texas: {
    actor: "intellifin-data~texas-business-permits-mcp",
    input: { mode: "combined_leads", city: "AUSTIN", maxItems: 5 },
  },
  sec: {
    actor: "intellifin-data~sec-form-d-kyb-mcp",
    input: { keyword: "software", minOfferingAmountUsd: 100000, includeAmendments: true, maxItems: 5 },
  },
};

const mode = process.argv[2] || "sec";
const spec = TARGETS[mode];
if (!spec) {
  console.error("Choose one of: permits | texas | sec");
  process.exit(1);
}
const token = process.env.APIFY_TOKEN;
if (!token) {
  console.error("Set APIFY_TOKEN environment variable first.");
  process.exit(1);
}

const url = `https://api.apify.com/v2/acts/${spec.actor}/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`;
const res = await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(spec.input),
});
if (!res.ok) {
  console.error(`Apify returned HTTP ${res.status}:`, await res.text());
  process.exit(1);
}
console.log(JSON.stringify(await res.json(), null, 2));
