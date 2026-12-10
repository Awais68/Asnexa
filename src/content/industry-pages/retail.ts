import type { IndustryPageContent } from "./types";

export const retail: IndustryPageContent = {
  slug: "retail",
  noun: "retail",
  heroEyebrow: "AI for retail and e-commerce",
  heroLead:
    "Assistants that handle order status, returns and product questions from live data, and pass complex cases to your support team with the context attached.",
  heroAlt: "A retail store interior",
  intro: {
    title: "Retail software that answers shoppers and",
    highlight: "keeps support costs flat as you grow",
    paragraphs: [
      "Order status, returns and the same product questions make up most retail support volume. We build assistants that answer them from your live order, stock and product data, on your website, in messaging apps and by phone.",
      "Complex cases, refunds above a threshold and unhappy customers go to your team with the full conversation attached. Every rule is yours to set, and every action the assistant takes is logged.",
    ],
    alt: "Shelves in a retail store",
  },
  impact: {
    title: "What a retail assistant is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against, measured against your own ticket data in the pilot.",
    stats: [
      { value: "24/7", label: "Order and product answers", note: "From live order and catalogue data, by design." },
      { value: "< 5s", label: "Order status lookup", note: "Design target per conversation, measured in the pilot." },
      { value: 100, suffix: "%", label: "Human review on refunds over your limit", note: "Your threshold, enforced on every refund." },
    ],
  },
  solutions: [
    {
      title: "Order support",
      body: "Where's my order, delivery changes and cancellations handled instantly from your order and carrier data.",
      points: [
        { title: "Order lookups", body: "By order number or email" },
        { title: "Delivery changes", body: "Addresses and dates updated" },
        { title: "Cancellations", body: "Within your rules" },
        { title: "Carrier tracking", body: "Live status in the chat" },
      ],
      alt: "A shopper checking out online on a laptop",
    },
    {
      title: "Returns and exchanges",
      body: "Return eligibility checked, labels issued and exchanges offered, following your policy, with exceptions passed to the team.",
      points: [
        { title: "Eligibility checks", body: "Against your return policy" },
        { title: "Labels issued", body: "Without a support ticket" },
        { title: "Exchange first", body: "Keep the sale where possible" },
        { title: "Reason capture", body: "Return reasons recorded" },
      ],
      alt: "A customer at a returns counter",
    },
    {
      title: "Personalised shopping assistance",
      body: "Product questions, comparisons and recommendations answered from your catalogue, so shoppers find the right product faster.",
      points: [
        { title: "Product answers", body: "From your catalogue data" },
        { title: "Comparisons", body: "Side-by-side, in plain words" },
        { title: "Recommendations", body: "Based on what shoppers need" },
        { title: "Stock checks", body: "Online and in-store" },
      ],
      alt: "A shop assistant using a tablet in a store",
    },
    {
      title: "Store and inventory operations",
      body: "Inventory synced across channels, low-stock alerts and daily trading summaries written for managers.",
      points: [
        { title: "Inventory sync", body: "One stock figure everywhere" },
        { title: "Low-stock alerts", body: "Before a best-seller runs out" },
        { title: "Trading summary", body: "Written for managers each morning" },
        { title: "Supplier follow-up", body: "Late deliveries chased" },
      ],
      alt: "Parcels ready to ship in an e-commerce warehouse",
    },
  ],
  builds: [
    { label: "Storefront", title: "A store that answers its own questions", body: "A fast storefront with an assistant on every product page, personalised recommendations and a short checkout.", bullets: ["Assistant on product pages", "Personalised recommendations", "Short checkout"], screen: "storefront" },
    { label: "Inventory sync", title: "One stock figure across every channel", body: "Stock synced between storefront, marketplaces, stores and warehouse, with mismatches flagged before an oversell.", bullets: ["Multi-channel sync", "Oversell alerts", "Change history"], screen: "inventory" },
    { label: "Support dashboard", title: "Support volume at a glance", body: "Conversations, resolutions, escalations and top questions in one dashboard, with the AI's notes on what changed.", bullets: ["Resolution rate", "Escalation queue", "Top questions this week"], screen: "dashboard" },
    { label: "Order API", title: "Connected to your commerce stack", body: "Shopify, your OMS, carriers and helpdesk connected through logged APIs and webhooks, retried on failure.", bullets: ["Order and carrier sync", "Helpdesk handoff", "Delivery log"], screen: "api" },
  ],
  benefits: [
    { title: "Lower support cost per order", body: "Routine questions are answered automatically, so volume grows without headcount." },
    { title: "Faster answers", body: "Shoppers get order status in seconds, at any hour." },
    { title: "More saved sales", body: "Exchanges and recommendations keep revenue that a refund would lose." },
    { title: "Accurate stock", body: "One inventory figure across every channel." },
    { title: "Insight from conversations", body: "See which products and policies generate the most questions." },
    { title: "Happier support team", body: "Agents handle the interesting cases, not the repetitive ones." },
  ],
  who: [
    { title: "Store and support managers", body: "Less repetitive volume and clearer daily reporting.", alt: "A store manager on the shop floor" },
    { title: "Growing brands", body: "Enterprise-grade support without an enterprise team.", alt: "A small business owner in a shop" },
    { title: "E-commerce leaders", body: "Support, stock and conversion data in one place.", alt: "An e-commerce team in an office" },
  ],
  faqs: [
    { q: "Does it work with Shopify?", a: "Yes. We integrate with Shopify and most commerce platforms, order management systems and helpdesks through their APIs." },
    { q: "Can it issue refunds?", a: "Only within the rules you set. Refunds above your threshold, or outside policy, go to a person." },
    { q: "What about in-store shoppers?", a: "The assistant can check store stock and reserve items for collection where your systems support it." },
    { q: "How do you measure success?", a: "We agree measures up front, such as resolution rate, response time and escalation rate, and report them against your baseline." },
    { q: "How long does a first release take?", a: "An order-support assistant typically takes four to six weeks from the approved spec." },
  ],
  projects: ["sn-collections", "e-commerce-storefront", "jewelry-vara-e-commerce", "customer-support-agent", "ecommerce-marketplace"],
  cta: { title: "Answer every shopper, at any hour", body: "Tell us your top support questions. We'll come back with a spec and a first release you can pilot on one channel." },
};
