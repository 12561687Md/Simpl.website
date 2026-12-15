import React from "react";

/**
 * Renders a paragraph string with `[label](https://...)` inline links and
 * `` `code` `` spans. Deliberately tiny — the blog content is trusted, authored
 * data, so this only needs to handle the two inline forms the posts use.
 *
 * Round 3 (Matt, 2026-12-07): no outbound links anywhere on the site. An
 * external [label](https://...) renders as its label only; internal links stay.
 */
export function RichText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  // Matches [label](https://external), [label](/internal), or `code`.
  const pattern = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)]+)\)|`([^`]+)`/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;

  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[1] && m[2]) {
      if (m[2].startsWith("/")) {
        nodes.push(
          <a key={k++} href={m[2]} style={{ color: "var(--accent)", textDecoration: "none", borderBottom: "1px solid var(--accent)" }}>
            {m[1]}
          </a>
        );
      } else {
        nodes.push(m[1]);
      }
    } else if (m[3]) {
      nodes.push(
        <code
          key={k++}
          className="mono"
          style={{ background: "var(--bg-soft)", border: "1px solid var(--rule)", borderRadius: 4, padding: "1px 6px", fontSize: "inherit" }}
        >
          {m[3]}
        </code>
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));

  return <>{nodes}</>;
}
