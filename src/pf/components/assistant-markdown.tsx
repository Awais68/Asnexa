import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Split out so react-markdown + remark-gfm load only when the chat opens. */
export default function AssistantMarkdown({ children }: { children: string }) {
  return <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>;
}
