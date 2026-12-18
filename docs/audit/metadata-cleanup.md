# Metadata cleanup

Audited the 75 URLs in the built sitemap against the local production server. All 75 returned HTTP 200, one H1, a canonical URL, a meta description, an indexable robots signal, and internal links. There are no duplicate titles or meta descriptions; no meta description is longer than 160 characters.

## Titles changed

| Page | Old title | New title | Length old → new |
|---|---|---|---:|
| `/work` | `Case Snapshots | AsNexa Technologies` | `Applied AI Workflow Examples | AsNexa Technologies` | 36 → 50 |
| `/projects` | `Portfolio | AsNexa Technologies` | `AI & Software Case Studies | AsNexa Technologies` | 31 → 48 |
| `/services` | `Services | AsNexa Technologies` | `AI, Automation & Software Services | AsNexa Technologies` | 30 → 56 |
| `/insights` | `Insights | AsNexa Technologies` | `AI Engineering Insights | AsNexa Technologies` | 30 → 45 |

## Descriptions shortened

| Page | Old description | New description | Length old → new |
|---|---|---|---:|
| `/industries/marketing` | Custom AI marketing software for brands and agencies: campaign automation, attribution analytics, personalisation and generative content, built around your stack. | AI marketing software for brands and agencies: campaign automation, attribution, personalisation and generative content built around your existing stack. | 162 → 153 |
| `/industries/supply-chain` | Custom AI supply chain software: demand forecasting, inventory, WMS, OMS, procurement and document AI, integrated with your ERP, with planners approving every change. | AI supply chain software for demand forecasting, inventory, WMS, OMS, procurement and document AI, integrated with your ERP and planner-approved changes. | 166 → 153 |
| `/industries/finance` | Custom AI for banks, fintechs and finance teams: document intelligence, reconciliation, risk scoring and onboarding agents, with human sign-off and a full audit trail. | AI for banks, fintechs and finance teams: document intelligence, reconciliation, risk scoring and onboarding agents, with human sign-off and audit trails. | 167 → 154 |
| `/industries/transportation` | Custom transportation and logistics software: TMS, dispatch, fleet telematics, freight document AI and shipment updates, with dispatchers approving every change. | Transportation software for logistics teams: TMS, dispatch, fleet telematics, freight document AI and shipment updates, with dispatcher-approved changes. | 161 → 153 |

The updated titles describe the page content more clearly; they are not padded to a fixed character target.
