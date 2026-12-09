import type { ComponentProps } from "react";
import { Bot, Workflow, LayoutDashboard, ShoppingCart, Compass, Plug, MessagesSquare, Mic, Atom, Wind, Hexagon, Container, Cloud, PenTool, FileCode, Database, Code2, Server, Sparkles, Zap, GitBranch, GitPullRequest } from "lucide-react";
import { Figma } from "@/pf/lib/brand-icons";

/**
 * An icon component as this map stores them: either a lucide-react icon or
 * one of the brand marks in brand-icons.tsx. Lucide's own `LucideIcon` is a
 * `ForwardRefExoticComponent`, which a plain function component does not
 * satisfy, so the map is typed on what both actually accept.
 */
export type IconComponent = (props: ComponentProps<"svg">) => React.ReactNode;

/**
 * Maps the string icon keys used in src/pf/data/site.ts to icon components,
 * so the data file stays free of React imports.
 */
export const iconMap: Record<string, IconComponent> = {
  bot: Bot,
  workflow: Workflow,
  layout: LayoutDashboard,
  "shopping-cart": ShoppingCart,
  compass: Compass,
  plug: Plug,
  "messages-square": MessagesSquare,
  mic: Mic,
  atom: Atom,
  wind: Wind,
  hexagon: Hexagon,
  container: Container,
  cloud: Cloud,
  "pen-tool": PenTool,
  figma: Figma,
  "file-code": FileCode,
  database: Database,
  "code-2": Code2,
  server: Server,
  sparkles: Sparkles,
  zap: Zap,
  "git-branch": GitBranch,
  "git-pull-request": GitPullRequest,
};

export function getIcon(key: string): IconComponent {
  return iconMap[key] ?? Bot;
}

/**
 * Renders a mapped icon by string key. Using a component here (instead of
 * aliasing `const Icon = getIcon(...)` inside render) keeps the React compiler
 * happy, it no longer sees a capitalized component being created during render.
 */
export function DynamicIcon({
  name,
  ...props
}: { name: string } & ComponentProps<"svg">) {
  const Icon = iconMap[name] ?? Bot;
  return <Icon {...props} />;
}
