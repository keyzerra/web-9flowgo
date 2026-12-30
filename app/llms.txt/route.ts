import { menu, readDoc, slugs } from "@/lib/docs";
import { REPO, SITE_URL, homeMetadata, tools } from "@/lib/site";

export const dynamic = "force-static";

// Ringkasan web ini untuk asisten AI (llmstxt.org).
export function GET() {
  const page = Object.fromEntries(slugs.map((s) => [readDoc("en", s).path, readDoc("en", s)]));
  const text = [
    "# 9FlowGo",
    `> ${homeMetadata("en").description}`,
    `Works with ${tools.map((t) => t.name).join(", ")}. Runs on Linux, Windows, and Docker. MIT licensed. Source code: ${REPO}`,
    ...menu("en").map((g) => [`## ${g.name || "Overview"}`, "", ...g.items.map((i) => `- [${i.title}](${SITE_URL}${i.path}): ${page[i.path].description}`)].join("\n")),
    `## Optional\n\n- [Indonesian version](${SITE_URL}/id/): the same site in Indonesian`,
  ].join("\n\n");
  return new Response(`${text}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
