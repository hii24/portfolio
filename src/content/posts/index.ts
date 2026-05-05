import {
  meta as aiPrMeta,
  Content as AiPrContent,
} from "./ai-pr-reviewer-50pct";
import {
  meta as mcpMeta,
  Content as McpContent,
} from "./mcp-react-devtools";

export type PostMeta = typeof aiPrMeta;

export const posts = [
  { meta: aiPrMeta, Content: AiPrContent },
  { meta: mcpMeta, Content: McpContent },
] as const;

// Sort by date desc — newest first
export const sortedPosts = [...posts].sort((a, b) =>
  a.meta.date < b.meta.date ? 1 : -1
);

export function getPost(slug: string) {
  return posts.find((p) => p.meta.slug === slug);
}

export const postSlugs = posts.map((p) => p.meta.slug);
