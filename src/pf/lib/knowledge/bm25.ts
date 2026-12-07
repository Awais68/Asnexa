// ─────────────────────────────────────────────────────────────
// BM25 ranking over knowledge sections.
//
// Matches whole words rather than substrings, so "rag" no longer matches
// "storage" and "ai" no longer matches every word containing those letters.
// Rare words count for more than common ones (IDF), and a section's title
// counts three times, so "pricing for RAG chatbots" lands on the RAG pricing
// section instead of whichever topic happened to list the most keywords.
// ─────────────────────────────────────────────────────────────

const K1 = 1.2;
const B = 0.75;
const TITLE_WEIGHT = 3;

const STOPWORDS = new Set(
  (
    "a an and are as at be but by can could did do does for from had has have he her his how i if in into is it its " +
    "him me my of on or our she so than that the their them then there these they this to us was we were what when where " +
    "which who why will with would you your about tell show give want need know please any some just also more " +
    "use used using uses like done " +
    "hai hain ka ki ke ko se mein main kya aur ye yeh wo woh"
  ).split(" ")
);

/**
 * Visitor words that mean the same thing as the site's wording. Mostly
 * Roman Urdu and casual phrasing the pages never use. Looked up by the
 * word as typed first, then by its stem, so "worked" (past jobs) can point
 * somewhere "work" (every service page) does not.
 */
const SYNONYMS: Record<string, string[]> = {
  kitna: ["pricing", "price"],
  paisa: ["pricing", "price"],
  cost: ["pricing", "price"],
  charge: ["pricing", "price"],
  rate: ["pricing", "price"],
  fee: ["pricing", "price"],
  budget: ["pricing", "price"],
  quote: ["pricing", "price"],
  banaya: ["built", "project"],
  kaam: ["project", "work"],
  certificate: ["certification"],
  certified: ["certification"],
  course: ["certification"],
  job: ["experience", "role"],
  career: ["experience"],
  cv: ["experience"],
  worked: ["experience"],
  before: ["experience"],
  previously: ["experience"],
  employer: ["experience"],
  resume: ["experience"],
  review: ["testimonial"],
  employee: ["fte"],
  chatbot: ["rag", "chatbot"],
  voice: ["voice", "call"],
};

/** True when `stem` still reads as a word root: 3+ letters with a vowel. */
function isRoot(stem: string) {
  return stem.length >= 3 && /[aeiouy]/.test(stem);
}

/** "shipp" → "ship", "plann" → "plan"; keeps "bill", "pass", "buzz". */
function undouble(stem: string) {
  return /([^aeiouylsz])\1$/.test(stem) ? stem.slice(0, -1) : stem;
}

/**
 * Crude suffix folding, so "worked", "working" and "works" all meet "work":
 * -ies/-ied → -y, -es after s/x/z/ch/sh, -s, -ed, -ing.
 * Not a real stemmer: it only has to fold a query word and a page word the
 * same way, and a wrong guess on either side is the same wrong guess.
 */
export function stem(word: string) {
  if (word.length > 4 && /ie[sd]$/.test(word)) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && /(s|x|z|ch|sh)es$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !/(ss|us|is|js)$/.test(word)) {
    return word.slice(0, -1);
  }
  if (word.endsWith("ed") && !word.endsWith("eed") && isRoot(word.slice(0, -2))) {
    return undouble(word.slice(0, -2));
  }
  if (word.endsWith("ing") && isRoot(word.slice(0, -3))) {
    return undouble(word.slice(0, -3));
  }
  return word;
}

/**
 * Lowercased words before stemming. Dotted names are kept whole and in
 * parts, so "Next.js" matches "nextjs", "next.js", and "next".
 */
function words(text: string): string[] {
  const out: string[] = [];
  for (const raw of text.toLowerCase().normalize("NFKD").match(/[a-z0-9]+(?:[.+#-][a-z0-9]+)*/g) ?? []) {
    const parts = raw.split(/[.+#-]/);
    if (parts.length > 1) out.push(parts.join(""));
    for (const part of parts) {
      if (part.length < 2 || STOPWORDS.has(part)) continue;
      out.push(part);
    }
  }
  return out;
}

/** Stemmed word tokens. */
export function tokenize(text: string): string[] {
  return words(text).map(stem);
}

/** Query tokens plus their synonyms, deduplicated. */
export function queryTerms(text: string): string[] {
  const terms = new Set<string>();
  for (const word of words(text)) {
    const t = stem(word);
    terms.add(t);
    for (const s of SYNONYMS[word] ?? SYNONYMS[t] ?? []) terms.add(stem(s));
  }
  return [...terms];
}

export type Bm25Doc = { title: string; body: string };

export function createBm25Index<T extends Bm25Doc>(docs: T[]) {
  const termFreqs = docs.map((d) => {
    const tf = new Map<string, number>();
    const tokens = [...Array(TITLE_WEIGHT).fill(tokenize(d.title)).flat(), ...tokenize(d.body)];
    for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    return { tf, length: tokens.length };
  });
  const avgLength = termFreqs.reduce((sum, d) => sum + d.length, 0) / Math.max(1, docs.length);

  const docFreq = new Map<string, number>();
  for (const { tf } of termFreqs) for (const t of tf.keys()) docFreq.set(t, (docFreq.get(t) ?? 0) + 1);

  function idf(term: string) {
    const df = docFreq.get(term) ?? 0;
    return Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
  }

  /** Docs with a positive score, best first. */
  function search(query: string): { doc: T; score: number }[] {
    const terms = queryTerms(query);
    if (!terms.length) return [];
    return docs
      .map((doc, i) => {
        const { tf, length } = termFreqs[i];
        let score = 0;
        for (const term of terms) {
          const f = tf.get(term);
          if (!f) continue;
          score += (idf(term) * f * (K1 + 1)) / (f + K1 * (1 - B + (B * length) / avgLength));
        }
        return { doc, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);
  }

  return { search };
}
