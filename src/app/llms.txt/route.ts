import { company } from "@/content/site";
import { services } from "@/content/services";

export function GET() {
  const lines: string[] = [
    `# ${company.name}`,
    "",
    `> ${company.description}`,
    "",
    `Website: ${company.siteUrl}`,
    "",
    "## Services",
    "",
    ...services.map(
      (s) => `- ${s.name}: ${s.summary} → ${company.siteUrl}/services/${s.slug}`,
    ),
    "",
    "## Key Pages",
    "",
    `- Home: ${company.siteUrl}/`,
    `- About: ${company.siteUrl}/about`,
    `- Contact: ${company.siteUrl}/contact`,
    `- Insights: ${company.siteUrl}/insights`,
    `- Blog: ${company.siteUrl}/blog`,
    `- Work: ${company.siteUrl}/work`,
    `- Projects: ${company.siteUrl}/projects`,
    `- Careers: ${company.siteUrl}/company/careers`,
    `- Tech Stack: ${company.siteUrl}/platform/stack`,
    "",
    "## Industries",
    "",
    `- Healthcare: ${company.siteUrl}/industries/healthcare`,
    `- Finance: ${company.siteUrl}/industries/finance`,
    `- Legal: ${company.siteUrl}/industries/legal`,
    `- Real Estate: ${company.siteUrl}/industries/real-estate`,
    `- Insurance: ${company.siteUrl}/industries/insurance`,
    `- Retail: ${company.siteUrl}/industries/retail`,
    `- Transportation: ${company.siteUrl}/industries/transportation`,
    `- Education: ${company.siteUrl}/industries/education`,
    `- Marketing: ${company.siteUrl}/industries/marketing`,
    `- Supply Chain: ${company.siteUrl}/industries/supply-chain`,
    "",
    "## Contact",
    "",
    `For project enquiries, visit ${company.siteUrl}/contact`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
