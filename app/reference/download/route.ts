import { archiveFormat, releaseSlug } from "@/lib/format.mjs";
import { getRuleSection } from "@/lib/archive";
export function GET() {
  const content = `ARCHIVE: ${archiveFormat.release.toUpperCase()}\nplayarchivemtg.com\n\nSETUP\n${getRuleSection(2)}\n\nOPENING HANDS AND MULLIGANS\n${getRuleSection(3)}\n\nEXCHANGE\n${getRuleSection(4)}\n\nAll other Commander rules apply.\n`;
  return new Response(content.replaceAll("**", ""), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition":
        `attachment; filename="archive-${releaseSlug}-reference.txt"`,
    },
  });
}
