import type { IndustryPageContent } from "./types";

export const fashion: IndustryPageContent = {
  slug: "fashion",
  noun: "fashion",
  heroEyebrow: "AI for the fashion industry",
  heroLead:
    "We build AI software for fashion brands, retailers and manufacturers: size guidance that cuts returns, demand forecasts your buyers can check, and storefronts that answer shoppers at any hour.",
  heroAlt: "Garments hanging on a rail in a fashion boutique",
  localPhotos: {
    hero: "/industries/fashion/hero-shopping.jpg",
    organic: "/industries/fashion/organic-model.jpg",
  },
  intro: {
    title: "Fashion Software That Turns Catalogue, Sales and Supplier Data Into",
    highlight: "Decisions Your Team Can Trust",
    paragraphs: [
      "We design and build AI systems for the parts of fashion that repeat every season: reading sell-through, forecasting demand by size and colour, guiding shoppers to the right fit and keeping suppliers on schedule. Merchandisers, designers and operations teams get one view of product, customer and stock instead of five exports.",
      "Each system is built on your own data, with the model's reasoning visible and a person approving anything that moves money or stock. You own the code, the evaluation set and the runbooks when we hand over, so your team can keep improving it after launch.",
    ],
    alt: "A rail of knitwear and coats in a softly lit boutique",
  },
  impact: {
    title: "What a Fashion AI System Is",
    highlight: "Built to Deliver",
    intro:
      "These are the targets we design and test against before launch. Your own baseline is measured in the first two weeks, so the pilot reports against your numbers, not an industry average.",
    stats: [
      { value: "24/7", label: "Fit and order answers", note: "Shopper questions answered from your live catalogue and order data, at any hour." },
      { value: 100, suffix: "%", label: "Buyer sign-off on reorders", note: "Forecasts suggest quantities; a buyer approves every purchase order. By design." },
      { value: "< 2s", label: "Size advice at add-to-cart", note: "Design target for a size recommendation on a product page, measured in the pilot." },
    ],
  },
  solutions: [
    {
      title: "Fashion Analytics and Trend Insight",
      body: "Sell-through, returns and search data combined into one view, so buyers and merchandisers can see which styles, sizes and colours are moving and why, before the season is half gone.",
      points: [
        { title: "Sell-through dashboards", body: "Style, size and colour performance in one place" },
        { title: "Trend signals", body: "Search and social demand tracked against your range" },
        { title: "Returns analysis", body: "Return reasons grouped so fit issues surface early" },
        { title: "Store performance", body: "Compare doors and channels on the same measures" },
      ],
      alt: "A designer checking a tablet beside a rail of shirts",
    },
    {
      title: "Size Guidance and Virtual Try-On",
      body: "Fit is the biggest reason fashion gets sent back. We build size recommendation and try-on experiences that learn from your own garment measurements and return history, so shoppers buy the right size the first time.",
      points: [
        { title: "Size recommendation", body: "Advice based on garment specs and past returns" },
        { title: "Try-on previews", body: "See a garment on a model or photo before buying" },
        { title: "Fit notes", body: "Runs small, runs large, told plainly at add-to-cart" },
        { title: "Works on mobile", body: "Built for the phone, where most shoppers browse" },
      ],
      alt: "A woman in sunglasses carrying shopping bags on a city street",
    },
    {
      title: "Supply Chain and Inventory Planning",
      body: "Demand forecasts by size and colour, reorder suggestions with the reasoning shown, and supplier updates chased automatically, so the right stock reaches the right store without excess.",
      points: [
        { title: "Demand forecasting", body: "Forecasts per SKU, size and location" },
        { title: "Reorder suggestions", body: "Quantities proposed, approved by a buyer" },
        { title: "Supplier follow-up", body: "Late confirmations chased and logged" },
        { title: "Stock balancing", body: "Transfers suggested between stores and warehouses" },
      ],
      alt: "Workers sewing and folding garments on a factory floor",
    },
    {
      title: "Fashion E-Commerce and Customer Experience",
      body: "Storefronts with personalised product feeds, an assistant that answers order and fit questions from live data, and checkout flows that keep the brand consistent from the feed to the fitting room.",
      points: [
        { title: "Personalised feeds", body: "Product order tuned to each shopper's taste" },
        { title: "Shopping assistant", body: "Order, stock and fit questions answered 24/7" },
        { title: "Omnichannel stock", body: "Online and in-store inventory in one view" },
        { title: "Faster checkout", body: "Fewer steps between basket and payment" },
      ],
      alt: "A flat lay of a knit hat, jeans, a sweater and a watch",
    },
  ],
  builds: [
    {
      label: "Online stores",
      title: "Storefronts That Sell on Every Screen",
      body: "Responsive storefronts with AI product discovery, size guidance and one-tap checkout, built so the brand looks and behaves the same on every device.",
      bullets: ["Personalised category feeds", "Size and fit guidance at add-to-cart", "Wishlists and restock alerts"],
      screen: "storefront",
    },
    {
      label: "Inventory sync",
      title: "One stock figure across every channel",
      body: "Inventory synced between your storefront, marketplaces, stores and warehouse, with exceptions flagged before a customer buys something you don't have.",
      bullets: ["Real-time stock across channels", "Oversell and mismatch alerts", "Audit log for every change"],
      screen: "inventory",
    },
    {
      label: "Ops dashboard",
      title: "The numbers the team checks every morning",
      body: "Orders, returns, fulfilment and warranty claims in one dashboard, with the AI's notes next to anything unusual so a manager can act without digging.",
      bullets: ["Fulfilment funnel by stage", "Returns and claims queue", "Daily summary written for managers"],
      screen: "dashboard",
    },
    {
      label: "Content CMS",
      title: "Product pages written and published faster",
      body: "A headless CMS where the AI drafts product descriptions and lookbook copy from your specs, and an editor reviews and publishes with a live preview.",
      bullets: ["Drafts from garment specs", "Brand tone kept consistent", "Editor approval before publishing"],
      screen: "cms",
    },
  ],
  benefits: [
    { title: "Higher conversion", body: "Shoppers who find their size and get answers quickly are more likely to buy, and less likely to send it back." },
    { title: "Fewer returns", body: "Size guidance trained on your own return reasons tackles the main cause of returns at the source." },
    { title: "Leaner stock", body: "Forecasts by size and colour reduce both stockouts and the end-of-season markdown pile." },
    { title: "Data-driven ranges", body: "Buyers see what is selling, where and to whom, and plan the next range on evidence." },
    { title: "Resale and circularity", body: "Pre-loved and repair programmes run on the same catalogue, stock and customer data." },
    { title: "Consistent brand, every channel", body: "One product record feeds the site, the marketplaces and the stores, in the same voice." },
  ],
  who: [
    { title: "Designers and Manufacturers", body: "Faster sampling decisions and production data that reaches the studio before the line is cut.", alt: "A fashion designer sketching in a studio" },
    { title: "Brands and Retailers", body: "Personalised storefronts, accurate forecasts and stock that lands where it will actually sell.", alt: "The front window of a clothing store" },
    { title: "Executives and Decision-Makers", body: "One view of product, customer and supply data, with the measures that matter reported every week.", alt: "A team planning on a wall of sticky notes" },
  ],
  faqs: [
    { q: "What is AI fashion software?", a: "Software where AI does the repetitive reading and matching: size recommendations, demand forecasts, product copy, order and fit questions. We build the application, the models behind it and the data pipelines that keep it accurate as your catalogue changes." },
    { q: "How long does a fashion AI project take?", a: "A focused first release, such as size guidance or a shopping assistant, usually takes six to ten weeks from the agreed spec. Larger builds that touch forecasting and several systems are planned in phases, each with its own release." },
    { q: "Can you add AI to our existing store?", a: "Yes. Most fashion work is integration: we connect to Shopify, your ERP, your warehouse system and your marketplaces through their APIs, and add the AI features on top of the store you already run." },
    { q: "Will a forecast ever place an order by itself?", a: "No. Forecasts suggest quantities and show their reasoning. A buyer approves every purchase order, and the approval is logged." },
    { q: "Do you handle sustainability and supplier traceability?", a: "We can record supplier, material and origin data against each product and report on it. We build the system that tracks it; the certification itself still comes from your auditors." },
  ],
  projects: ["sn-collections", "jewelry-vara-e-commerce", "e-commerce-storefront", "leather-erp", "customer-support-agent"],
  cta: {
    title: "Build the Fashion Software Your Team Keeps Asking For",
    body: "Tell us the workflow that costs you the most each season. We'll come back with a written spec, a timeline and a fixed first release.",
  },
};
