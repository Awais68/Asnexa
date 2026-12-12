/**
 * A question-answer block designed for the top of an article: surfaces the
 * direct answer immediately, before the reader scrolls. The same Q/A pair
 * should also appear in the page's FAQ items so <FaqJsonLd> emits the
 * structured data — this component renders the visual block only.
 */
export function AnswerFirst({ question, answer }: { question: string; answer: string }) {
  return (
    <aside
      aria-label="Quick answer"
      className="not-prose my-8 rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-8"
    >
      <p className="font-display text-lg font-semibold leading-snug text-text">
        {question}
      </p>
      <p className="mt-3 leading-relaxed text-muted">{answer}</p>
    </aside>
  );
}
