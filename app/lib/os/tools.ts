/** Business tools our systems run on or deliver into (official marks in public/logos/color). Matt 12-15: owners' tools only, no developer stack. Shared by the homepage tool row (ToolRow) and its structured data. */
export const TOOLS = [
  { file: "googleads", name: "Google Ads" },
  { file: "highlevel", name: "HighLevel", wordmark: true },
  { file: "googlemaps", name: "Google Maps" },
  { file: "googleanalytics", name: "Google Analytics" },
  { file: "gmail", name: "Gmail" },
  { file: "jira", name: "Jira" },
  { file: "googlecloud", name: "Google Cloud" },
  { file: "cloudflare", name: "Cloudflare" },
  { file: "mercury", name: "Mercury" },
] as const;
