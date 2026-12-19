import fs from "node:fs";
import path from "node:path";

const outputDir = process.argv[2] || "dist";
const base = "https://orpheusfinancial.co";

const sitemap = fs.readFileSync(
  "public/sitemap.xml",
  "utf8"
);

const urls = [...new Set(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(match => match[1].trim())
)];

const groups = {
  "Company": [],
  "Services": [],
  "Jurisdictions": [],
  "Insights and Articles": [],
  "Other Pages": []
};

for (const url of urls) {
  const route = new URL(url).pathname;

  const title = route === "/"
    ? "Home"
    : route.split("/").filter(Boolean).pop()
        .replace(/-/g, " ")
        .replace(/\b\w/g, c => c.toUpperCase());

  const entry = `- [${title}](${url})`;

  if (route.startsWith("/blog/")) {
    groups["Insights and Articles"].push(entry);
  } else if (route.startsWith("/services")) {
    groups["Services"].push(entry);
  } else if (route.startsWith("/jurisdictions")) {
    groups["Jurisdictions"].push(entry);
  } else if (["/", "/about", "/contact", "/blog"].includes(route)) {
    groups["Company"].push(entry);
  } else {
    groups["Other Pages"].push(entry);
  }
}

const lines = [
  "# Orpheus Financial",
  "",
  "> Orpheus Financial provides financial advisory, corporate structuring, banking, treasury, private wealth and cross-border advisory insights.",
  "",
  `Official website: ${base}`,
  "",
  "This file provides an index of publicly available company information, services and published articles.",
  ""
];

for (const [name, entries] of Object.entries(groups)) {
  if (!entries.length) continue;

  lines.push(`## ${name}`, "", ...entries, "");
}

lines.push(
  "## Resources",
  "",
  `- [XML Sitemap](${base}/sitemap.xml)`,
  `- [Contact Orpheus Financial](${base}/contact)`,
  ""
);

fs.mkdirSync(outputDir, { recursive: true });

fs.writeFileSync(
  path.join(outputDir, "llms.txt"),
  lines.join("\n")
);

console.log(`LLMS.TXT GENERATED: ${urls.length} URLs`);
