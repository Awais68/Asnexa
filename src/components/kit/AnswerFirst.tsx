import Link from "next/link";

/**
 * A question-answer block designed for the top of an article: surfaces the
 * direct answer immediately, before the reader scrolls. FAQ structured data
 * is separate and should represent only the page's actual FAQ content.
 */
export function AnswerFirst({
  question,
  answer,
  relatedLinks = [],
}: {
  question: string;
  answer: string;
  relatedLinks?: { label: string; href: string }[];
}) {
  return (
    <aside
      aria-label="Quick answer"
      className="not-prose my-8 rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-8"
    >
      <p className="font-display text-lg font-semibold leading-snug text-text">
        {question}
      </p>
      <p className="mt-3 leading-relaxed text-muted">{answer}</p>
      {relatedLinks.length > 0 && (
        <nav aria-label="Related services" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {relatedLinks.map((link) => (
            <Link key={link.href} href={link.href} className="font-semibold text-accent-soft underline-offset-4 hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </aside>
  );
}
