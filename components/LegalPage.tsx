import { readFileSync } from "node:fs";
import path from "node:path";
import { marked } from "marked";

// Renders one of the markdown files in /content. Edit those files to change the text.
export default function LegalPage({ file }: { file: string }) {
  const md = readFileSync(path.join(process.cwd(), "content", file), "utf8");
  const html = marked.parse(md, { async: false }) as string;
  return (
    <section className="legal">
      <div className="container">
        <article className="legal-inner prose" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </section>
  );
}
