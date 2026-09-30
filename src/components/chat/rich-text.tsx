import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/**
 * Renders the small subset of markdown the assistant uses: paragraphs,
 * bullet and numbered lists, **bold**, `code` and [links](url).
 * No HTML is ever injected.
 */

const INLINE = /(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|`[^`]+`)/g;

function renderLink(label: string, href: string, key: string) {
  if (href.startsWith("/")) {
    return (
      <Link key={key} href={href} className="prose-link">
        {label}
      </Link>
    );
  }
  if (/^(https?:|mailto:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a
        key={key}
        href={href}
        className="prose-link"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {label}
      </a>
    );
  }
  return <Fragment key={key}>{label}</Fragment>;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(INLINE).map((token, i) => {
    const key = `${keyPrefix}-${i}`;
    const link = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) return renderLink(link[1], link[2], key);
    if (/^\*\*[^*]+\*\*$/.test(token)) {
      return (
        <strong key={key} className="font-semibold text-paper">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (/^`[^`]+`$/.test(token)) {
      return (
        <code key={key} className="font-mono text-[0.9em]">
          {token.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={key}>{token}</Fragment>;
  });
}

export function RichText({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, b) => {
        const lines = block.split("\n").filter((l) => l.trim());
        const bullets = lines.every((l) => /^\s*[-*•]\s+/.test(l));
        const numbered = lines.every((l) => /^\s*\d+[.)]\s+/.test(l));
        if (lines.length && (bullets || numbered)) {
          const List = numbered ? "ol" : "ul";
          return (
            <List
              key={b}
              className={`my-2 space-y-1 pl-5 ${numbered ? "list-decimal" : "list-disc"} marker:text-faint`}
            >
              {lines.map((l, i) => (
                <li key={i}>
                  {renderInline(
                    l.replace(/^\s*([-*•]|\d+[.)])\s+/, ""),
                    `${b}-${i}`,
                  )}
                </li>
              ))}
            </List>
          );
        }
        return (
          <p key={b} className="my-2 first:mt-0 last:mb-0">
            {lines.map((l, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {renderInline(l, `${b}-${i}`)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}
