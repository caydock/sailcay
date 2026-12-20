import { marked } from "marked";

export function renderMarkdown(markdown: string): string {
  marked.setOptions({ gfm: true, breaks: true });
  return marked.parse(markdown || "", { async: false }) as string;
}
