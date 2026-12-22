import Markdown from "react-markdown";
import { getRuleSection } from "@/lib/archive";

export function SetupSteps() {
  return (
    <div className="setup-steps">
      <Markdown>{getRuleSection(2)}</Markdown>
    </div>
  );
}
