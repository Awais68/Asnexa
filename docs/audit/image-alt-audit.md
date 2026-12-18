# JSX Image Alt Inventory

Generated from `src/` on 2026-12-18 using the TypeScript JSX parser. 101 `<Image>` / `<img>` usages found.

- Missing alt attributes: **0**
- Explicitly decorative (`alt=""`): **40**; check only if surrounding content does not convey the same information.
- Dynamic alt values requiring content review: **50**; missing alt attributes: **0**.
- Decorative images use `alt=""` so screen readers skip them; this is correct only when nearby text already conveys any relevant information.

## Ambiguous or dynamic entries

- `src/app/blog/[slug]/page.tsx:145`: Image, {{post.title}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/app/services/ai-voice-agents/page.tsx:258`: Image, {{cover.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/blog/BlogSections.tsx:43`: Image, {{cover.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/education/EduImage.tsx:23`: Image, {{media.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/finance/FinanceImage.tsx:24`: Image, {{media.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/healthcare/HealthImage.tsx:24`: Image, {{media.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/industry/BuildTabs.tsx:154`: Image, {{s.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/industry/WorkRail.tsx:44`: Image, {{`${p.title} screenshot`}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/insurance/InsuranceImage.tsx:19`: Image, {{media.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/kit/GlassNav.tsx:264`: Image, {{active.featured.image.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/kit/KitImage.tsx:52`: Image, {{slot.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/legal/LegalImage.tsx:24`: Image, {{media.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/Photo.tsx:34`: Image, {{alt ?? photo.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/portfolio/PortfolioExperience.tsx:301`: Image, {{alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/rag/RagMediaImage.tsx:40`: Image, {{media.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/real-estate/EstateImage.tsx:23`: Image, {{media.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/supply-chain/ScImage.tsx:20`: Image, {{media.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/components/voice/VoiceHero.tsx:154`: Image, {{media.inset.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/project-gallery.tsx:70`: Image, {{`${title} screenshot ${idx + 1}`}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/agent-capabilities.tsx:101`: Image, {{item.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/blog-carousel.tsx:45`: Image, {{post.title}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/capability-stack.tsx:43`: Image, {{cap.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/certifications.tsx:41`: Image, {{`${c.title} certificate issued by ${c.issuer}`}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-hero.tsx:126`: Image, {{fteHero.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-hero.tsx:141`: Image, {{fteHero.photo.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-hero.tsx:153`: Image, {{fteHero.imageSecondaryAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-page.tsx:90`: Image, {{fteProblem.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-page.tsx:230`: Image, {{fteLoop.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-page.tsx:329`: Image, {{fteEngineering.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-page.tsx:349`: Image, {{layer.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-page.tsx:446`: Image, {{role.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-page.tsx:567`: Image, {{cs.title}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-page.tsx:797`: Image, {{fteIndustries.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-page.tsx:821`: Image, {{fteStack.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/digital-fte-page.tsx:975`: Image, {{fteGuardrails.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/generative-ai-page.tsx:58`: Image, {{genaiChallenges.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/generative-ai-page.tsx:139`: Image, {{item.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/generative-ai-page.tsx:236`: Image, {{cs.title}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/generative-ai-page.tsx:346`: Image, {{genaiIndustries.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/generative-ai-page.tsx:371`: Image, {{genaiStack.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/generative-ai-page.tsx:503`: Image, {{genaiSecurity.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/generative-ai-three.tsx:120`: Image, {{genaiHero.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/products.tsx:56`: Image, {{product.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/projects.tsx:351`: Image, {{`${project.title} preview`}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/service-page-template.tsx:173`: Image, {{alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/service-page-template.tsx:263`: Image, {{art.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/service-page-template.tsx:283`: Image, {{hero.photo.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/service-page-template.tsx:682`: Image, {{p.title}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/services-hero-collage.tsx:45`: Image, {{tile.alt}}; Dynamic alt; verify the backing content is specific and non-empty.
- `src/pf/components/sections/services.tsx:70`: Image, {{service.imageAlt}}; Dynamic alt; verify the backing content is specific and non-empty.

## Complete JSX image list

| Source | Tag | Alt value | Audit note |
|---|---|---|---|
| `src/app/admin/admin-shell.tsx:74` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/app/blog/[slug]/page.tsx:86` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/app/blog/[slug]/page.tsx:145` | `<Image>` | {{post.title}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/app/projects/page.tsx:87` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/app/services/ai-voice-agents/page.tsx:258` | `<Image>` | {{cover.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/agents/AgentsHero.tsx:58` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/agents/AgentsHero.tsx:100` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/agents/AgentsHero.tsx:104` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/agents/AgentsSections.tsx:94` | `<Image>` | An operator at a desk late in the evening with several systems open across laptop and monitor | Descriptive text; review accuracy against rendered image |
| `src/components/agents/AgentsSections.tsx:124` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/agents/AgentsSections.tsx:185` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/agents/AgentsSections.tsx:217` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/agents/AgentsSections.tsx:398` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/blog/BlogHero.tsx:49` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/blog/BlogHero.tsx:87` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/blog/BlogSections.tsx:34` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/blog/BlogSections.tsx:43` | `<Image>` | {{cover.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/blog/BlogSections.tsx:148` | `<Image>` | A hand holding a compass over a paper map | Descriptive text; review accuracy against rendered image |
| `src/components/blog/BlogSections.tsx:187` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/education/EduImage.tsx:23` | `<Image>` | {{media.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/enterprise/Challenges.tsx:24` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/enterprise/EnterpriseHero.tsx:104` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/enterprise/EnterpriseHero.tsx:113` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/enterprise/Principle.tsx:23` | `<Image>` | A team at their desks in a bright office, reviewing work on their monitors | Descriptive text; review accuracy against rendered image |
| `src/components/enterprise/Process.tsx:34` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/enterprise/Solutions.tsx:27` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/enterprise/Solutions.tsx:49` | `<Image>` | An engineering team gathered around monitors in an operations room, reviewing a live system | Descriptive text; review accuracy against rendered image |
| `src/components/enterprise/StatsRow.tsx:15` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/finance/FinanceHero.tsx:58` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/finance/FinanceHero.tsx:96` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/finance/FinanceImage.tsx:24` | `<Image>` | {{media.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/healthcare/HealthImage.tsx:24` | `<Image>` | {{media.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/HeroStage.tsx:33` | `<img>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/industry/BuildTabs.tsx:154` | `<Image>` | {{s.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/industry/IndustryHero.tsx:67` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/industry/IndustrySections.tsx:225` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/industry/WorkRail.tsx:44` | `<Image>` | {{`${p.title} screenshot`}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/insurance/InsuranceImage.tsx:19` | `<Image>` | {{media.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/kit/GlassNav.tsx:264` | `<Image>` | {{active.featured.image.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/kit/KitImage.tsx:52` | `<Image>` | {{slot.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/kit/SiteFooter.tsx:120` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/legal/LegalImage.tsx:24` | `<Image>` | {{media.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/Logo.tsx:23` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/MarketHelper.tsx:77` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/marketing/MarketingHero.tsx:55` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/marketing/MarketingHero.tsx:95` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/marketing/MarketingHero.tsx:147` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/Photo.tsx:34` | `<Image>` | {{alt ?? photo.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/portfolio/PortfolioExperience.tsx:209` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/portfolio/PortfolioExperience.tsx:231` | `<Image>` | A developer at a desk with several monitors showing live dashboards late at night | Descriptive text; review accuracy against rendered image |
| `src/components/portfolio/PortfolioExperience.tsx:301` | `<Image>` | {{alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/portfolio/PortfolioExperience.tsx:559` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/portfolio/PortfolioExperience.tsx:733` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/rag/RagMediaImage.tsx:40` | `<Image>` | {{media.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/real-estate/EstateImage.tsx:23` | `<Image>` | {{media.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/sections/Approach.tsx:13` | `<Image>` | A small team reviewing code together on a large monitor in a bright office with a city view | Descriptive text; review accuracy against rendered image |
| `src/components/sections/Footer.tsx:41` | `<Image>` | AsNexa Technologies | Descriptive text; review accuracy against rendered image |
| `src/components/sections/Orbit.tsx:271` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/sections/Writing.tsx:65` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/supply-chain/ScImage.tsx:20` | `<Image>` | {{media.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/components/voice/VoiceHero.tsx:91` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/components/voice/VoiceHero.tsx:154` | `<Image>` | {{media.inset.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/chat-mascot.tsx:192` | `<img>` | alt="" | Declared decorative; confirm image adds no information |
| `src/pf/components/chat-mascot.tsx:194` | `<img>` | alt="" | Declared decorative; confirm image adds no information |
| `src/pf/components/footer.tsx:48` | `<Image>` | AsNexa Technologies | Descriptive text; review accuracy against rendered image |
| `src/pf/components/nav.tsx:29` | `<Image>` | AsNexa | Descriptive text; review accuracy against rendered image |
| `src/pf/components/project-gallery.tsx:70` | `<Image>` | {{`${title} screenshot ${idx + 1}`}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/agent-capabilities.tsx:101` | `<Image>` | {{item.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/blog-carousel.tsx:45` | `<Image>` | {{post.title}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/blog-marquee.tsx:43` | `<Image>` | alt="" | Declared decorative; confirm image adds no information |
| `src/pf/components/sections/capability-stack.tsx:43` | `<Image>` | {{cap.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/certifications.tsx:41` | `<Image>` | {{`${c.title} certificate issued by ${c.issuer}`}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-hero.tsx:126` | `<Image>` | {{fteHero.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-hero.tsx:141` | `<Image>` | {{fteHero.photo.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-hero.tsx:153` | `<Image>` | {{fteHero.imageSecondaryAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-page.tsx:90` | `<Image>` | {{fteProblem.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-page.tsx:230` | `<Image>` | {{fteLoop.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-page.tsx:329` | `<Image>` | {{fteEngineering.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-page.tsx:349` | `<Image>` | {{layer.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-page.tsx:446` | `<Image>` | {{role.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-page.tsx:523` | `<Image>` | A human and a robotic hand meeting on a working agreement | Descriptive text; review accuracy against rendered image |
| `src/pf/components/sections/digital-fte-page.tsx:567` | `<Image>` | {{cs.title}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-page.tsx:797` | `<Image>` | {{fteIndustries.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-page.tsx:821` | `<Image>` | {{fteStack.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/digital-fte-page.tsx:975` | `<Image>` | {{fteGuardrails.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/generative-ai-page.tsx:58` | `<Image>` | {{genaiChallenges.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/generative-ai-page.tsx:139` | `<Image>` | {{item.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/generative-ai-page.tsx:236` | `<Image>` | {{cs.title}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/generative-ai-page.tsx:346` | `<Image>` | {{genaiIndustries.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/generative-ai-page.tsx:371` | `<Image>` | {{genaiStack.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/generative-ai-page.tsx:503` | `<Image>` | {{genaiSecurity.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/generative-ai-three.tsx:120` | `<Image>` | {{genaiHero.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/hero.tsx:174` | `<Image>` | Portrait of Awais Niaz, Full-Stack and Agentic AI Engineer | Descriptive text; review accuracy against rendered image |
| `src/pf/components/sections/products.tsx:56` | `<Image>` | {{product.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/projects.tsx:351` | `<Image>` | {{`${project.title} preview`}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/service-page-template.tsx:173` | `<Image>` | {{alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/service-page-template.tsx:263` | `<Image>` | {{art.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/service-page-template.tsx:283` | `<Image>` | {{hero.photo.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/service-page-template.tsx:682` | `<Image>` | {{p.title}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/services-hero-collage.tsx:45` | `<Image>` | {{tile.alt}} | Dynamic alt; verify the backing content is specific and non-empty |
| `src/pf/components/sections/services.tsx:70` | `<Image>` | {{service.imageAlt}} | Dynamic alt; verify the backing content is specific and non-empty |
