import { archiveFormat, releaseSlug } from "@/lib/format.mjs";
import { getRuleSection } from "@/lib/archive";
export function GET() {
  const content = `ARCHIVE: ${archiveFormat.release.toUpperCase()}
playarchivemtg.com

${getRuleSection(1)}

SETUP
${getRuleSection(2)}

THE ARCHIVE
${getRuleSection(3)}

EXCHANGE
${getRuleSection(4)}

EMPTY LIBRARY
${getRuleSection(5)}

All other Commander rules apply.
`;
  return new Response(content.replaceAll("**", ""), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition":
        `attachment; filename="archive-${releaseSlug}-reference.txt"`,
    },
  });
}
